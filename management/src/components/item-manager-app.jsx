import "./item-manager-app.css"

import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager() {

    /*
     * !!! IMPORTANT !!!
     * - You MUST use the given states and refs in your code.
     * - You MAY add additional state, refs, and variables if needed.
     */

    const [items, setItems] = useState([]);
    const [errorMsg, setErrorMsg] = useState("");

    // You must use this ref for the item name input
    const itemName = useRef(null);

    // Additional refs for category and price
    const itemCategory = useRef(null);
    const itemPrice = useRef(null);

    // State for auto-incrementing ID
    const [nextId, setNextId] = useState(1);

    // Category icons mapping
    const categoryIcons = {
        Stationary: stationaryLogo,
        Kitchenware: kitchenwareLogo,
        Appliance: applianceLogo
    };

    // Handle add item
    const handleAddItem = () => {
        const name = itemName.current.value.trim();
        const category = itemCategory.current.value;
        const price = itemPrice.current.value;

        // Validation: Name must not be empty
        if (name === "") {
            setErrorMsg("Item name must not be empty");
            return;
        }

        // Validation: Item name must not be duplicated (case insensitive)
        const isDuplicate = items.some(
            item => item.name.toLowerCase() === name.toLowerCase()
        );
        if (isDuplicate) {
            setErrorMsg("Item must not be duplicated");
            return;
        }

        // Validation: Category must be selected
        if (category === "") {
            setErrorMsg("Please select a category");
            return;
        }

        // Validation: Price must not be less than 0
        const priceValue = parseFloat(price);
        if (isNaN(priceValue) || priceValue < 0) {
            setErrorMsg("Price must not be less than 0");
            return;
        }

        // Add new item
        const newItem = {
            id: nextId,
            name: name,
            category: category,
            price: priceValue
        };

        setItems([...items, newItem]);
        setNextId(nextId + 1);
        setErrorMsg("");

        // Clear form inputs
        itemName.current.value = "";
        itemCategory.current.value = "";
        itemPrice.current.value = "";
    };

    // Handle delete item
    const handleDeleteItem = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    /*
     * !!! IMPORTANT !!!
     * - Implement your output based on the given sample layout.
     * - The id and className attributes below MUST be preserved.
     * - Your CSS MUST use the existing id and className selectors.
     */
    return (
        <>
            <div id="h1">
                Item Management
            </div>
            <div id="data-area">
                <table id="item-table" className="item-table">
                    <thead>
                        <tr>
                            <th id="col-item-id">ID</th>
                            <th id="col-item-name">Name</th>
                            <th id="col-item-category">Category</th>
                            <th id="col-item-price">Price</th>
                            <th id="col-item-action">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map(item => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>
                                    <img
                                        src={categoryIcons[item.category]}
                                        alt={item.category}
                                        style={{ width: '24px', height: '24px' }}
                                    />
                                </td>
                                <td>{item.price.toFixed(2)}</td>
                                <td>
                                    <img
                                        src={deleteLogo}
                                        alt="Delete"
                                        onClick={() => handleDeleteItem(item.id)}
                                        style={{ width: '24px', height: '24px', cursor: 'pointer' }}
                                    />
                                </td>
                            </tr>
                        ))}
                        <tr>
                            <td></td>
                            <td>
                                <input
                                    type="text"
                                    ref={itemName}
                                    placeholder="Item name"
                                    style={{ width: '100%', padding: '4px' }}
                                />
                            </td>
                            <td>
                                <select
                                    ref={itemCategory}
                                    defaultValue=""
                                    style={{ width: '100%', padding: '4px' }}
                                >
                                    <option value="" disabled>Select category</option>
                                    <option value="Stationary">Stationary</option>
                                    <option value="Kitchenware">Kitchenware</option>
                                    <option value="Appliance">Appliance</option>
                                </select>
                            </td>
                            <td>
                                <input
                                    type="number"
                                    ref={itemPrice}
                                    placeholder="Price"
                                    step="0.01"
                                    style={{ width: '100%', padding: '4px' }}
                                />
                            </td>
                            <td>
                                <button
                                    onClick={handleAddItem}
                                    style={{
                                        padding: '4px 12px',
                                        cursor: 'pointer',
                                        backgroundColor: '#4CAF50',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px'
                                    }}
                                >
                                    Add Item
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div id="error-message">
                {errorMsg && <div style={{ color: 'red', marginTop: '10px' }}>{errorMsg}</div>}
            </div>
        </>
    );
}

export default ItemManager