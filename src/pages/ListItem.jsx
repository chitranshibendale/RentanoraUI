import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import CategoryPicker from '../components/listItem/CategoryPicker.jsx';
import FormSection from '../components/listItem/FormSection.jsx';
import PhotoUploader from '../components/listItem/PhotoUploader.jsx';
import { SelectField, TextField } from '../components/listItem/FormFields.jsx';
import MarketplaceIcon from '../components/MarketplaceIcon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import urls from '../constants/urls.js';
import userDisplayStrings from '../constants/userDisplayStrings.jsx';
import {
    CLOTHING_OPTIONS,
    LISTING_CATEGORIES,
    LISTING_TYPES,
    MAX_BRAND_LENGTH,
    MAX_CUSTOM_SIZE_LENGTH,
    MAX_LISTING_PHOTOS,
    MAX_TITLE_LENGTH,
    USAGE_OPTIONS,
} from '../constants/listItemOptions.js';

import clothingImage from '../assets/categories/clothing.webp';
import furnitureImage from '../assets/categories/furniture.webp';
import electronicsImage from '../assets/categories/electronics-appliances.webp';
import vehiclesImage from '../assets/categories/vehicles.webp';

const HERO_IMAGES = [clothingImage, furnitureImage, electronicsImage, vehiclesImage];

const DEFAULT_CATEGORY = 'CLOTHING';
const MAX_PRICE_DIGITS = 9;

const EMPTY_FORM = {
    title: '',
    collection: '',
    outfitCategory: '',
    outfitType: '',
    size: '',
    customSize: '',
    purchasedAgo: '',
    timesWorn: '',
    condition: '',
    originalPrice: '',
    price: '',
    brand: '',
};

const ITEM_FIELDS = ['title', 'collection', 'outfitCategory', 'outfitType', 'size'];
const USAGE_FIELDS = ['purchasedAgo', 'timesWorn', 'condition'];

function toDigits(value) {
    return value.replace(/\D/g, '').slice(0, MAX_PRICE_DIGITS);
}

function formatAmount(digits) {
    return digits ? Number(digits).toLocaleString('en-IN') : '';
}

function validate(form, photos, text, isRent) {
    const errors = {};
    const requiredFields = isRent ? [...ITEM_FIELDS, ...USAGE_FIELDS] : ITEM_FIELDS;

    requiredFields.forEach(field => {
        if (!form[field].trim()) {
            errors[field] = text.fieldRequired;
        }
    });

    if (form.size === 'CUSTOM' && !form.customSize.trim()) {
        errors.customSize = text.fieldRequired;
    }

    ['originalPrice', 'price'].forEach(field => {
        if (!(Number(form[field]) > 0)) {
            errors[field] = text.invalidPrice;
        }
    });

    if (!photos.some(photo => photo.status === 'ready')) {
        errors.photos = text.addPhoto;
    }

    return errors;
}

export default function ListItem() {
    const text = userDisplayStrings.listItem;
    const navigate = useNavigate();
    const { user, isLoading } = useAuth();

    const [listingType, setListingType] = useState(LISTING_TYPES.RENT);
    const [category, setCategory] = useState(DEFAULT_CATEGORY);
    const [form, setForm] = useState(EMPTY_FORM);
    const [photos, setPhotos] = useState([]);
    const [errors, setErrors] = useState({});
    const [result, setResult] = useState(null);

    if (isLoading) {
        return null;
    }

    if (!user) {
        return <Navigate to={urls.signIn} replace />;
    }

    const isRent = listingType === LISTING_TYPES.RENT;
    const selectedCategory = LISTING_CATEGORIES.find(
        item => item.value === category
    );

    function updateField(field, value) {
        setForm(current => ({ ...current, [field]: value }));
        setErrors(current => ({ ...current, [field]: undefined }));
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

    function handleSubmit(event) {
        event.preventDefault();

        const nextErrors = validate(form, photos, text, isRent);
        setErrors(nextErrors);

        setResult(
            Object.keys(nextErrors).length > 0
                ? { tone: 'error', message: text.fixErrors }
                : { tone: 'success', message: text.listingComingSoon }
        );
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
            <section className="overflow-hidden bg-[#f5ebe2]">
                <div
                    className="
                        mx-auto grid max-w-[1200px] items-center gap-8
                        px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]
                        lg:py-14
                    "
                >
                    <div>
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

                    <div aria-hidden="true" className="grid grid-cols-4 gap-3">
                        {HERO_IMAGES.map((image, index) => (
                            <img
                                key={image}
                                src={image}
                                alt=""
                                className={`
                                    aspect-[3/4] w-full rounded-2xl object-cover
                                    shadow-sm
                                    ${index % 2 === 1 ? 'translate-y-4' : ''}
                                `}
                            />
                        ))}
                    </div>
                </div>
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
                    />

                    <p
                        role="status"
                        className={`
                            m-0 flex items-center gap-3 rounded-lg px-4 py-3
                            font-sans text-sm
                            ${selectedCategory.supported
                            ? 'bg-[#f3e6dc] text-[#45301f]'
                            : 'bg-[#fbeceb] text-[#9c3029]'}
                        `}
                    >
                        <MarketplaceIcon name="info" className="h-5 w-5 text-[#570b24]" />
                        {selectedCategory.supported
                            ? text.categorySelected(selectedCategory.label)
                            : text.categoryComingSoon(selectedCategory.label.toLowerCase())}
                    </p>
                </section>

                {selectedCategory.supported && (
                    <>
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

                                    {form.size === 'CUSTOM' && (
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
                                        options={USAGE_OPTIONS.timesWorn}
                                        value={form.timesWorn}
                                        onChange={value => updateField('timesWorn', value)}
                                        required
                                        error={errors.timesWorn}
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
                    </>
                )}

                {result && (
                    <p
                        role={result.tone === 'error' ? 'alert' : 'status'}
                        className={`
                            m-0 rounded-xl border border-solid px-4 py-3
                            font-sans text-sm
                            ${result.tone === 'error'
                            ? 'border-[#e7cfc8] bg-[#fbeceb] text-[#9c3029]'
                            : 'border-[#cfe0bd] bg-[#e8f1dc] text-[#356319]'}
                        `}
                    >
                        {result.message}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={!selectedCategory.supported}
                    className="
                        flex w-full cursor-pointer items-center justify-center
                        gap-3 rounded-2xl border-0 bg-[#6e1a1a] px-6 py-4
                        font-sans text-lg font-semibold text-white
                        transition-colors hover:bg-[#570b24]
                        disabled:cursor-not-allowed disabled:opacity-50
                    "
                >
                    <MarketplaceIcon name="cloudUpload" className="h-6 w-6" />
                    {isRent ? text.submitRent : text.submitSell}
                </button>
            </form>
        </article>
    );
}