import { CLOTHING_OPTIONS, CUSTOM_SIZE, USAGE_OPTIONS } from '../constants/listItemOptions.js';

/**
 * Display label for a stored option value (e.g. PRE_BRIDAL -> "Pre-bridal (haldi, mehendi, sangeet)"),
 * using the same option lists as the List Your Item form.
 */
export function optionLabel(options, value) {
    return options?.find(option => option.value === value)?.label ?? value;
}

export function clothingSizeLabel(details) {
    if (details.size === CUSTOM_SIZE) {
        return details.customSize;
    }

    return optionLabel(CLOTHING_OPTIONS.size, details.size);
}

export function clothingDetailLabel(field, value) {
    return optionLabel(CLOTHING_OPTIONS[field], value);
}

export function usageLabel(field, value) {
    return optionLabel(USAGE_OPTIONS[field], value);
}
