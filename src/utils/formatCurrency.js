const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
});

export default function formatCurrency(amountInPaise) {
    return formatter.format(amountInPaise / 100);
}