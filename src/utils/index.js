export function formatPrice(price){
    return new Intl.NumberFormat("us-US", {
        currency: "USD",
        style: "currency",
        currencyDisplay:"symbol",
    }).format(price.toFixed(2))
}