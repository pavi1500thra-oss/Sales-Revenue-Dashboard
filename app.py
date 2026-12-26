
from flask import Flask, render_template, jsonify
import pandas as pd

app = Flask(__name__)


# Load sales dataset
def load_sales_data():
    df = pd.read_csv("sales_data.csv")
    df["Order_Date"] = pd.to_datetime(df["Order_Date"])
    df["Revenue"] = df["Quantity"] * df["Unit_Price"]
    return df


@app.route("/")
def dashboard():
    df = load_sales_data()

    total_sales = int(df["Quantity"].sum())
    total_revenue = float(df["Revenue"].sum())
    total_orders = int(df["Order_ID"].nunique())

    average_order = (
        total_revenue / total_orders if total_orders > 0 else 0
    )

    return render_template(
        "index.html",
        total_sales=total_sales,
        total_revenue=total_revenue,
        total_orders=total_orders,
        average_order=average_order
    )


# API for chart data
@app.route("/api/chart-data")
def chart_data():
    df = load_sales_data()

    monthly = (
        df.groupby(df["Order_Date"].dt.to_period("M"))["Revenue"]
        .sum()
    )

    category = df.groupby("Category")["Revenue"].sum()

    products = (
        df.groupby("Product")["Revenue"]
        .sum()
        .sort_values(ascending=False)
        .head(5)
    )

    return jsonify({
        "monthly_labels": monthly.index.strftime("%B %Y").tolist(),
        "monthly_values": monthly.values.tolist(),

        "category_labels": category.index.tolist(),
        "category_values": category.values.tolist(),

        "product_labels": products.index.tolist(),
        "product_values": products.values.tolist()
    })


if __name__ == "__main__":
    app.run(debug=True)