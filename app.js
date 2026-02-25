const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data.json');
const raw = fs.readFileSync(filePath, 'utf-8');
const data = JSON.parse(raw);

displayReport(data);

function displayReport(data) {

    const storeName = getStoreName(data);
    const currency = getCurrency(data);
    const totalRevenue = getTotalRevenue(data.sales);
    const totalItemsSold = getTotalItemsSold(data.sales);
    const averagePricePerItem = getAveragePricePerItem(totalRevenue, totalItemsSold);
    const topSellingProductName = getTopSellingProductName(data.sales);

    console.log(
        "|SALES REPORT|",
        "\nStore Name: " + storeName,
        "\nCurrency: " + currency,
        "\nTotal revenue generated: " + totalRevenue,
        "\nTotal number of items sold: " + totalItemsSold,
        "\nAverage selling price per item: " + averagePricePerItem + "(rounded-off upto two decimal points)",
        "\nTop selling product(by revenue): " + topSellingProductName
    );
    displayRevenueGroupedByProduct(data.sales);
    displayRevenueGroupedByCategory(data.sales);

};

// Compute Functions

function getStoreName (data) {
    return data.store;
};

function getCurrency (data) {
    return data.currency;
};

function getTotalRevenue (sales) {

    return sales.reduce((acc, cur) => {

        return acc + cur.price * cur.quantity;
    
    }, 0);

};

function getTotalItemsSold (sales) {

    return sales.reduce((acc, cur) => {
        
        return acc + cur.quantity;
    
    } ,0);

};

function getAveragePricePerItem (totalRevenue, totalItemsSold) {    
    
    return Math.round(totalRevenue / totalItemsSold * 100) / 100;
    //rounded-off upto 2 decimal points

};

function getTopSellingProductName (sales) {
    
    // by revenue, not price
    return sales.reduce((acc, cur) => {
        
        return acc.price * acc.quantity >= cur.price * cur.quantity ? acc : cur;
    
    }).product;

};

function getRevenueGroupedByProduct (sales) {

    const revenuePerProduct = sales.reduce((acc, cur) => {

        acc[cur.product] = (acc[cur.product] || 0) + cur.price * cur.quantity;
        
        return acc;

    } ,{});

    return Object.entries(revenuePerProduct).map(item => ({product: item[0], revenue: item[1]})).sort((a, b) => b.revenue - a.revenue);

};

function getRevenueGroupedByCategory (sales) {
    
    const revenuePerCategory = sales.reduce((acc, cur) => {

         acc[cur.category] = (acc[cur.category] || 0) + cur.price * cur.quantity;
         
         return acc;

    } ,{});

    return Object.entries(revenuePerCategory).map(item => ({category : item[0], revenue : item[1]})).sort((a,b) => b.revenue - a.revenue);

};

// Display Functions

function displayRevenueGroupedByProduct (sales) {
        
    console.log("Revenue grouped by product: ");
    
    getRevenueGroupedByProduct(sales).forEach(item => console.log(item.product + ": " + item.revenue));
    
};

function displayRevenueGroupedByCategory (sales) {
        
    console.log("Revenue grouped by category: ");
    
    getRevenueGroupedByCategory(sales).forEach(item => console.log(item.category + ": " + item.revenue));

};
