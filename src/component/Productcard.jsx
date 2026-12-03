import { useEffect, useState } from "react";
import Handlebars from "handlebars";
import productTemplate from "../Templates/ProductTemplate.hbs?raw";
const ProductCard = ({ product }) => {
    const [html, setHtml] = useState("");

    useEffect(() => {
        Handlebars.registerHelper("formatCurrency", function (price) {
            return "$" + Number(price).toFixed(2);
        });

        const template = Handlebars.compile(productTemplate);

        const result = template(product);

        setHtml(result);
    }, [product]);

    return (
        <div
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
};

export default ProductCard;