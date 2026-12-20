import { useEffect, useState } from "react";
import { emailMyCart, getCartItems } from "../services/cartService";

function Cart() {
    const [cart, setCart] = useState(null);
    const [error, setError] = useState("");
    const [toast, setToast] = useState(null);
    const [sendingEmail, setSendingEmail] = useState(false);

    useEffect(() => {
        if (!toast) return undefined;

        const timeoutId = window.setTimeout(() => setToast(null), 3500);
        return () => window.clearTimeout(timeoutId);
    }, [toast]);

    async function handleEmailCart() {
        try {
            setSendingEmail(true);
            setToast(null);

            const result = await emailMyCart();
            setToast({
                type: "success",
                message: result.message || "Cart email sent successfully.",
            });
        } catch (error) {
            setToast({
                type: "error",
                message:
                    error.response?.data?.message ||
                    error.message ||
                    "Could not send cart email.",
            });
        } finally {
            setSendingEmail(false);
        }
    }
    useEffect(() => {
        async function loadCart() {
            try {
                const cartData = await getCartItems();
                setCart(cartData);
            } catch (error) {
                setError(error.message);
            }
        }

        loadCart();
    }, []);

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    if (!cart) {
        return <p>Loading cart...</p>;
    }

    return (
        <section>
            {toast && (
                <div
                    className={`toast toast-${toast.type}`}
                    role={toast.type === "error" ? "alert" : "status"}
                    aria-live={toast.type === "error" ? "assertive" : "polite"}
                >
                    {toast.message}
                    <button
                        className="toast-close"
                        type="button"
                        onClick={() => setToast(null)}
                        aria-label="Dismiss notification"
                    >
                        ×
                    </button>
                </div>
            )}
            <h1>My Cart</h1>

            {cart.items.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                cart.items.map((item) => (
                    <p key={item.productId._id}>
                        {item.productId.name} — Quantity: {item.quantity}
                    </p>
                ))
            )}
            {cart.items.length > 0 && (
                <button
                    type="button"
                    onClick={handleEmailCart}
                    disabled={sendingEmail}
                >
                    {sendingEmail ? "Sending..." : "Email my cart"}
                </button>
            )}
        </section>
    );
}

export default Cart;
