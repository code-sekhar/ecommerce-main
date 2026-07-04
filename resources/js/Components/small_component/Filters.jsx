import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import React from "react";
import { Accordion, Form, Button } from "react-bootstrap";
export default function Filters({
                                    categories,
                                    brands,
                                    selectedCategory,
                                    setSelectedCategory,
                                    selectedBrand,
                                    setSelectedBrand,
                                    priceRange,
                                    setPriceRange,
                                }) {

    console.log("Filters re-rendered with:",
        categories,
    );
    return (
        <div className="filters-container  bg-white  rounded">
            <div className="d-flex justify-content-between align-items-center mb-3 filter_header">
                <h5 className="fw-bold m-0">Filters</h5>
                <Button
                    variant="link"
                    className="text-primary p-0"
                    onClick={() => {
                        setSelectedCategory("");
                        setSelectedBrand([]);
                        setPriceRange(5000);
                    }}
                >
                    Clear
                </Button>
            </div>

            {/* Price */}
            <div className="mb-4 price_filterss">
                <h6 className="fw-semibold mb-2">Price</h6>
                <Form.Range
                    min={0}
                    max={5000}
                    value={priceRange[1]}
                    onChange={(e) =>
                        setPriceRange([priceRange[0], Number(e.target.value)])
                    }
                    className="custom-range"
                />

                <div className="d-flex justify-content-between small text-muted">
                    <span>₹ {priceRange[0]}</span>
                    <span>₹ {priceRange[1]}</span>
                </div>
            </div>

            {/* Category */}
            <Accordion defaultActiveKey={["0"]} alwaysOpen flush>
                <Accordion.Item eventKey="0">
                    <Accordion.Header>Category</Accordion.Header>

                    <Accordion.Body
                        style={{
                            display: "block",
                            visibility: "visible",
                            opacity: 1,
                            height: "auto",
                            overflow: "visible",
                            background: "#fff",
                            color: "#000",
                        }}
                    >
                        <Form.Check
                            type="checkbox"
                            name="category"
                            label="All"
                            checked={selectedCategory === ""}
                            onChange={() => setSelectedCategory("")}
                            className="mb-2"
                        />

                        {categories?.map((cat) => (
                            <Form.Check
                                key={cat.id}
                                type="checkbox"
                                name="category"
                                label={cat.name}
                                checked={selectedCategory === cat.slug}
                                onChange={() => setSelectedCategory(cat.slug)}
                                className="mb-2"
                            />
                        ))}
                    </Accordion.Body>
                </Accordion.Item>

                {/* Brands */}
                <Accordion.Item eventKey="1">
                    <Accordion.Header>Brands</Accordion.Header>
                    <Accordion.Body
                        style={{
                            display: "block",
                            visibility: "visible",
                            opacity: 1,
                            height: "auto",
                            overflow: "visible",
                            background: "#fff",
                            color: "#000",
                        }}
                    >
                        <Form.Check
                            type="checkbox"
                            name="brandAll"
                            label="All"
                            checked={selectedBrand.length === 0}
                            onChange={() => setSelectedBrand([])}
                            className="mb-2"
                        />

                        {brands?.map((brand) => (
                            <Form.Check
                                key={brand.id}
                                label={brand.name}
                                checked={selectedBrand.includes(brand.slug)}
                                type="checkbox"
                                onChange={() =>
                                    setSelectedBrand((prev) =>
                                        prev.includes(brand.slug)
                                            ? prev.filter((b) => b !== brand.slug)
                                            : [...prev, brand.slug]
                                    )
                                }
                                className="mb-2"
                            />
                        ))}
                    </Accordion.Body>
                </Accordion.Item>

                {/* Size */}
                {/* <Accordion.Item eventKey="2">
                    <Accordion.Header>Size</Accordion.Header>
                    <Accordion.Body>
                        <p className="text-muted small">Size filters go here...</p>
                    </Accordion.Body>
                </Accordion.Item> */}

                {/* Color */}
                {/* <Accordion.Item eventKey="3">
                    <Accordion.Header>Color</Accordion.Header>
                    <Accordion.Body>
                        <p className="text-muted small">Color filters go here...</p>
                    </Accordion.Body>
                </Accordion.Item> */}
            </Accordion>
        </div>
    );
}
