function calculateQuote() {
    const coursePrices = {
        "First Aid": 1500,
        "Sewing": 1500,
        "Landscaping": 1500,
        "Life Skills": 1500,
        "Child Minding": 750,
        "Cooking": 750,
        "Garden Maintenance": 750
    };
    const selected = Array.from(document.getElementById('courses').selectedOptions).map(opt => opt.value);
    let total = selected.reduce((sum, course) => sum + coursePrices[course], 0);
    let discount = 0;
    if (selected.length === 2) discount = 0.05;
    else if (selected.length === 3) discount = 0.10;
    else if (selected.length > 3) discount = 0.15;
    let discountedTotal = total * (1 - discount);
    let result = `Selected courses: ${selected.join(', ')}<br>Total: R${total}`;
    if (discount > 0) {
        result += `<br>Discount: ${discount * 100}%<br><strong>Discounted Total: R${discountedTotal.toFixed(2)}</strong>`;
    }
    document.getElementById('quoteResult').innerHTML = result;
    return false;
}
