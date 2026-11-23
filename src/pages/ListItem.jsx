import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import CategoryPicker from '../components/listItem/CategoryPicker.jsx';
import FormSection from '../components/listItem/FormSection.jsx';
import PhotoUploader from '../components/listItem/PhotoUploader.jsx';
import { SelectField, TextField } from '../components/listItem/FormFields.jsx';
import MarketplaceIcon from '../components/MarketplaceIcon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
    clearListingDraft,
    getListingDraft,
    saveListingDraft,
} from '../services/listingDraftStore.js';
import { createListing, uploadListingPhotos } from '../services/listingService.js';
import { HTTP_STATUS } from '../constants/apiConstants.js';
import urls from '../constants/urls.js';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import {
    CLOTHING_OPTIONS,
    CUSTOM_SIZE,
    LISTING_CATEGORIES,
    LISTING_TYPES,
    MAX_BRAND_LENGTH,
    MAX_CUSTOM_SIZE_LENGTH,
    MAX_LISTING_PHOTOS,
    MAX_TITLE_LENGTH,
    USAGE_OPTIONS,
} from '../constants/listItemOptions.js';

import heroImage from '../assets/about-rentals.webp';

const DEFAULT_CATEGORY = 'CLOTHING';

const RESULT_STYLES = {
    error: 'border-[#e7cfc8] bg-[#fbeceb] text-[#9c3029]',
    success: 'border-[#cfe0bd] bg-[#e8f1dc] text-[#356319]',
    info: 'border-[#e3d5c4] bg-[#f3e6dc] text-[#45301f]',
};
// Prices are sent in paise as 32-bit integers, so rupee amounts stay below ₹1 crore.
const MAX_PRICE_DIGITS = 7;
const RENT_PRICE_CAP_DIVISOR = 2;
const PHOTO_READY = 'ready';

const SUBMIT_STEPS = Object.freeze({
    UPLOADING: 'uploading',
    SAVING: 'saving',
});

const EMPTY_FORM = {
    title: '',
    collection: '',
    outfitCategory: '',
    outfitType: '',
    size: '',
    customSize: '',
    purchasedAgo: '',
    timesUsed: '',
    condition: '',
    originalPrice: '',
    price: '',
    brand: '',
};

const ITEM_FIELDS = ['title', 'collection', 'outfitCategory', 'outfitType', 'size'];
const USAGE_FIELDS = ['purchasedAgo', 'timesUsed', 'condition'];

function toDigits(value) {
    return value.replace(/\D/g, '').slice(0, MAX_PRICE_DIGITS);
}

function formatAmount(digits) {
    return digits ? Number(digits).toLocaleString('en-IN') : '';
}

function maxRentalPrice(originalPrice) {
    return Math.floor(Number(originalPrice) / RENT_PRICE_CAP_DIVISOR);
}

function validate(form, photos, text, isRent) {
    const errors = {};
    const requiredFields = isRent ? [...ITEM_FIELDS, ...USAGE_FIELDS] : ITEM_FIELDS;

    requiredFields.forEach(field => {
        if (!form[field].trim()) {
            errors[field] = text.fieldRequired;
        }
    });

    if (form.size === CUSTOM_SIZE && !form.customSize.trim()) {
        errors.customSize = text.fieldRequired;
    }

    ['originalPrice', 'price'].forEach(field => {
        if (!(Number(form[field]) > 0)) {
            errors[field] = text.invalidPrice;
        }
    });

    const maxPrice = maxRentalPrice(form.originalPrice);

    if (isRent && !errors.originalPrice && !errors.price && Number(form.price) > maxPrice) {
        errors.price = text.rentalPriceTooHigh(formatAmount(String(maxPrice)));
    }

    if (!photos.some(photo => photo.status === PHOTO_READY)) {
        errors.photos = text.addPhoto;
    }

    return errors;
}

function restorePhotos(photos = []) {
    return photos.map(photo => ({
        ...photo,
        previewUrl: URL.createObjectURL(photo.file),
    }));
}

export default function ListItem() {
    const text = userDisplayStrings.listItem;
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();

    const requestedType = location.state?.listingType === LISTING_TYPES.SELL
        ? LISTING_TYPES.SELL
        : LISTING_TYPES.RENT;

    const [draft] = useState(getListingDraft);
    const [listingType, setListingType] = useState(draft?.listingType ?? requestedType);
    const [category, setCategory] = useState(draft?.category ?? DEFAULT_CATEGORY);
    const [form, setForm] = useState(draft?.form ?? EMPTY_FORM);
    const [photos, setPhotos] = useState(() => restorePhotos(draft?.photos));
    const [errors, setErrors] = useState({});
    const [result, setResult] = useState(
        draft ? { tone: 'info', message: text.draftRestored } : null
    );
    const [submitStep, setSubmitStep] = useState(null);

    useEffect(() => {
        clearListingDraft();
    }, []);

    const isRent = listingType === LISTING_TYPES.RENT;

    function updateField(field, value) {
        setForm(current => ({ ...current, [field]: value }));
        setErrors(current => ({
            ...current,
            [field]: undefined,
            ...(field === 'originalPrice' && { price: undefined }),
        }));
        setResult(null);
    }

    function updatePhotos(updater) {
        setPhotos(updater);
        setErrors(current => ({ ...current, photos: undefined }));
        setResult(null);
    }

    function selectListingType(type) {
        setListingType(type);
        setErrors({});
        setResult(null);
    }

    function readyPhotos() {
        return photos.filter(photo => photo.status === PHOTO_READY);
    }

    function keepDraftAndSignIn() {
        saveListingDraft({ listingType, category, form, photos: readyPhotos() });
        navigate(urls.signIn, { state: { from: urls.listItem } });
    }

    function resetForm() {
        photos.forEach(photo => photo.previewUrl && URL.revokeObjectURL(photo.previewUrl));
        setForm(EMPTY_FORM);
        setPhotos([]);
        setErrors({});
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (submitStep) {
            return;
        }

        const nextErrors = validate(form, photos, text, isRent);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            setResult({ tone: 'error', message: text.fixErrors });
            return;
        }

        if (!user) {
            keepDraftAndSignIn();
            return;
        }

        try {
            setSubmitStep(SUBMIT_STEPS.UPLOADING);
            setResult({ tone: 'info', message: text.uploadingPhotos });
            const imageIds = await uploadListingPhotos(readyPhotos().map(photo => photo.file));

            setSubmitStep(SUBMIT_STEPS.SAVING);
            setResult({ tone: 'info', message: text.savingListing });
            await createListing({ listingType, category, form, imageIds });

            resetForm();
            setResult({ tone: 'success', message: text.listingSubmitted });
        } catch (error) {
            if (error.status === HTTP_STATUS.UNAUTHORIZED) {
                keepDraftAndSignIn();
                return;
            }

            setResult({ tone: 'error', message: error.apiMessage || text.listingFailed });
        } finally {
            setSubmitStep(null);
        }
    }

    const toggleClassName = isActive => `
        flex flex-1 cursor-pointer items-center justify-center gap-2
        rounded-full border-0 px-5 py-3 font-sans text-base font-semibold
        transition-colors
        ${isActive
        ? 'bg-[#6e1a1a] text-white'
        : 'bg-transparent text-[#570b24] hover:bg-[#f8e9e6]'}
    `;

    return (
        <article className="bg-[#fbf6f1] pb-16 text-[#30251f]">
            <section className="grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
                <div className="self-center px-5 py-10 sm:px-8 lg:max-w-[680px] lg:px-[8%] lg:py-14">
                    <h1
                        className="
                            m-0 text-[clamp(2rem,4vw,3.25rem)]
                            font-semibold leading-tight text-[#570b24]
                        "
                    >
                        {text.heroTitleLine1}
                        <span className="block">{text.heroTitleLine2}</span>
                    </h1>

                    <p className="mt-4 mb-0 max-w-md font-sans text-base leading-relaxed text-[#45301f]">
                        {isRent ? text.heroDescriptionRent : text.heroDescriptionSell}
                    </p>
                </div>

                <img
                    src={heroImage}
                    alt=""
                    className="
                        h-full max-h-[460px] min-h-[280px] w-full object-cover
                        rounded-tl-[120px] lg:min-h-[340px] lg:rounded-tl-[180px]
                    "
                />
            </section>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="mx-auto grid max-w-[1200px] gap-5 px-5 pt-8 sm:px-8"
            >
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            aria-label={text.back}
                            className="cursor-pointer border-0 bg-transparent p-1 text-[#570b24]"
                        >
                            <MarketplaceIcon name="arrowLeft" className="h-7 w-7" />
                        </button>

                        <h2 className="m-0 font-sans text-3xl font-semibold text-[#30251f]">
                            {text.pageTitle}
                        </h2>
                    </div>

                    <div
                        className="
                            flex w-full max-w-md rounded-full border border-solid
                            border-[#e3d5c4] bg-[#fffdf9] p-1 sm:w-auto sm:min-w-96
                        "
                    >
                        <button
                            type="button"
                            aria-pressed={isRent}
                            onClick={() => selectListingType(LISTING_TYPES.RENT)}
                            className={toggleClassName(isRent)}
                        >
                            <MarketplaceIcon name="calendar" className="h-5 w-5" />
                            {text.rentOut}
                        </button>

                        <button
                            type="button"
                            aria-pressed={!isRent}
                            onClick={() => selectListingType(LISTING_TYPES.SELL)}
                            className={toggleClassName(!isRent)}
                        >
                            <MarketplaceIcon name="tag" className="h-5 w-5" />
                            {text.sell}
                        </button>
                    </div>
                </div>

                <section
                    className="
                        grid gap-4 rounded-2xl border border-solid border-[#ecdcd2]
                        bg-[#fffaf6] px-5 py-5 sm:px-6
                    "
                >
                    <CategoryPicker
                        question={isRent ? text.categoryQuestionRent : text.categoryQuestionSell}
                        categories={LISTING_CATEGORIES}
                        value={category}
                        onChange={value => {
                            setCategory(value);
                            setResult(null);
                        }}
                        comingSoonLabel={userDisplayStrings.home.comingSoon}
                    />
                </section>

                <FormSection icon="package" title={text.itemDetails}>
                    <div className="grid gap-5">
                        <TextField
                            id="list-title"
                            label={text.itemTitle}
                            placeholder={text.itemTitlePlaceholder}
                            value={form.title}
                            onChange={value => updateField('title', value)}
                            maxLength={MAX_TITLE_LENGTH}
                            required
                            error={errors.title}
                        />

                        <div className="grid gap-5 sm:grid-cols-3">
                            <SelectField
                                id="list-collection"
                                label={text.collection}
                                placeholder={text.collectionPlaceholder}
                                options={CLOTHING_OPTIONS.collection}
                                value={form.collection}
                                onChange={value => updateField('collection', value)}
                                required
                                error={errors.collection}
                            />

                            <SelectField
                                id="list-outfit-category"
                                label={text.outfitCategory}
                                placeholder={text.outfitCategoryPlaceholder}
                                options={CLOTHING_OPTIONS.outfitCategory}
                                value={form.outfitCategory}
                                onChange={value => updateField('outfitCategory', value)}
                                required
                                error={errors.outfitCategory}
                            />

                            <SelectField
                                id="list-outfit-type"
                                label={text.outfitType}
                                placeholder={text.outfitTypePlaceholder}
                                options={CLOTHING_OPTIONS.outfitType}
                                value={form.outfitType}
                                onChange={value => updateField('outfitType', value)}
                                required
                                error={errors.outfitType}
                            />
                        </div>

                        <div className="grid gap-5 sm:grid-cols-3">
                            <SelectField
                                id="list-size"
                                label={text.size}
                                placeholder={text.sizePlaceholder}
                                options={CLOTHING_OPTIONS.size}
                                value={form.size}
                                onChange={value => updateField('size', value)}
                                required
                                error={errors.size}
                            />

                            {form.size === CUSTOM_SIZE && (
                                <div className="sm:col-span-2">
                                    <TextField
                                        id="list-custom-size"
                                        label={text.customSize}
                                        placeholder={text.customSizePlaceholder}
                                        value={form.customSize}
                                        onChange={value => updateField('customSize', value)}
                                        maxLength={MAX_CUSTOM_SIZE_LENGTH}
                                        required
                                        error={errors.customSize}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </FormSection>

                {isRent && (
                    <FormSection icon="hanger" title={text.usageCondition}>
                        <div className="grid gap-5 sm:grid-cols-3">
                            <SelectField
                                id="list-purchased"
                                label={text.purchasedAgo}
                                placeholder={text.purchasedAgoPlaceholder}
                                options={USAGE_OPTIONS.purchasedAgo}
                                value={form.purchasedAgo}
                                onChange={value => updateField('purchasedAgo', value)}
                                required
                                error={errors.purchasedAgo}
                            />

                            <SelectField
                                id="list-times-worn"
                                label={text.timesWorn}
                                placeholder={text.timesWornPlaceholder}
                                options={USAGE_OPTIONS.timesUsed}
                                value={form.timesUsed}
                                onChange={value => updateField('timesUsed', value)}
                                required
                                error={errors.timesUsed}
                            />

                            <SelectField
                                id="list-condition"
                                label={text.condition}
                                placeholder={text.conditionPlaceholder}
                                options={USAGE_OPTIONS.condition}
                                value={form.condition}
                                onChange={value => updateField('condition', value)}
                                required
                                help={text.conditionHelp}
                                error={errors.condition}
                            />
                        </div>
                    </FormSection>
                )}

                <FormSection icon="tag" title={text.pricingBrand}>
                    <div className="grid gap-5 sm:grid-cols-2">
                        <TextField
                            id="list-original-price"
                            label={text.originalPrice}
                            placeholder={text.originalPricePlaceholder}
                            value={formatAmount(form.originalPrice)}
                            onChange={value => updateField('originalPrice', toDigits(value))}
                            prefix="₹"
                            inputMode="numeric"
                            required
                            error={errors.originalPrice}
                        />

                        <TextField
                            id="list-price"
                            label={isRent ? text.rentalPrice : text.salePrice}
                            placeholder={isRent ? text.rentalPricePlaceholder : text.salePricePlaceholder}
                            value={formatAmount(form.price)}
                            onChange={value => updateField('price', toDigits(value))}
                            prefix="₹"
                            inputMode="numeric"
                            required
                            hint={isRent && Number(form.originalPrice) > 0
                                ? text.rentalPriceMax(formatAmount(String(maxRentalPrice(form.originalPrice))))
                                : undefined}
                            error={errors.price}
                        />

                        <div className="sm:col-span-2">
                            <TextField
                                id="list-brand"
                                label={text.brand}
                                placeholder={text.brandPlaceholder}
                                value={form.brand}
                                onChange={value => updateField('brand', value)}
                                maxLength={MAX_BRAND_LENGTH}
                            />
                        </div>
                    </div>
                </FormSection>

                <FormSection icon="image" title={text.photos}>
                    <PhotoUploader
                        photos={photos}
                        setPhotos={updatePhotos}
                        maxPhotos={MAX_LISTING_PHOTOS}
                        error={errors.photos}
                    />
                </FormSection>

                {result && (
                    <p
                        role={result.tone === 'error' ? 'alert' : 'status'}
                        className={`
                            m-0 rounded-xl border border-solid px-4 py-3
                            font-sans text-sm ${RESULT_STYLES[result.tone]}
                        `}
                    >
                        {result.message}
                        {result.tone === 'success' && (
                            <>
                                {' '}
                                <Link
                                    to={urls.myListings}
                                    className="font-semibold text-inherit underline"
                                >
                                    {text.viewMyListings}
                                </Link>
                            </>
                        )}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={submitStep !== null}
                    aria-busy={submitStep !== null}
                    className="
                        flex w-full cursor-pointer items-center justify-center
                        gap-3 rounded-2xl border-0 bg-[#6e1a1a] px-6 py-4
                        font-sans text-lg font-semibold text-white
                        transition-colors hover:bg-[#570b24]
                        disabled:cursor-wait disabled:opacity-70
                    "
                >
                    <MarketplaceIcon name="cloudUpload" className="h-6 w-6" />
                    {submitStep
                        ? text.submitting
                        : isRent ? text.submitRent : text.submitSell}
                </button>
            </form>
        </article>
    );
}