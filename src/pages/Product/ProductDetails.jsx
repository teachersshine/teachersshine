
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    BadgeCheck,
    Camera,
    Check,
    ChevronRight,
    CircleHelp,
    Heart,
    Minus,
    PackageCheck,
    Plus,
    Search,
    ShoppingCart,
    Truck,
} from "lucide-react";

import { useCart } from "../../context/CartContext";
import products from "../../data/products";
import "./ProductDetails.css";

const DELIVERY_PRICE = 9;
const NOTIFICATION_DURATION = 2800;

const formatPrice = (price) =>
    `${Number(price || 0).toFixed(3)} DT`;

function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();

    const notificationTimer = useRef(null);

    const product = useMemo(
        () => products.find((item) => String(item.id) === String(id)),
        [id]
    );

    const productImages = useMemo(() => {
        if (product?.images?.length) {
            return product.images;
        }

        return product?.image ? [product.image] : [];
    }, [product]);

    const hasVariants =
        Array.isArray(product?.variants) &&
        product.variants.length > 0;

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [isFavorite, setIsFavorite] = useState(false);
    const [showNotification, setShowNotification] = useState(false);

    const currentPrice = selectedVariant
        ? Number(selectedVariant.price)
        : Number(product?.price || 0);

    const isAvailable = product?.available !== false;

    const totalPrice = currentPrice * quantity;

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

        setQuantity(1);
        setSelectedImage(0);
        setIsFavorite(false);
        setShowNotification(false);

        setSelectedVariant(product?.variants?.[0] || null);

        if (notificationTimer.current) {
            window.clearTimeout(notificationTimer.current);
            notificationTimer.current = null;
        }
    }, [id, product]);

    useEffect(() => {
        return () => {
            if (notificationTimer.current) {
                window.clearTimeout(notificationTimer.current);
            }
        };
    }, []);

    const handleQuantityChange = useCallback((amount) => {
        setQuantity((current) =>
            Math.max(1, Math.min(99, current + amount))
        );
    }, []);

    const handleAddToCart = useCallback(() => {
        if (!product || !isAvailable) return;
        if (hasVariants && !selectedVariant) return;

        const productToAdd = {
            ...product,
            price: currentPrice,
            selectedVariant: selectedVariant
                ? { ...selectedVariant }
                : null,
        };

        addToCart(productToAdd, quantity);

        setShowNotification(true);

        if (notificationTimer.current) {
            window.clearTimeout(notificationTimer.current);
        }

        notificationTimer.current = window.setTimeout(() => {
            setShowNotification(false);
            notificationTimer.current = null;
        }, NOTIFICATION_DURATION);
    }, [
        product,
        isAvailable,
        hasVariants,
        selectedVariant,
        currentPrice,
        quantity,
        addToCart,
    ]);

    const handleVariantSelect = useCallback((variant) => {
        setSelectedVariant(variant);
    }, []);

    const handleImageSelect = useCallback((index) => {
        setSelectedImage(index);
    }, []);

    const handleFavorite = useCallback(() => {
        setIsFavorite((current) => !current);
    }, []);

    if (!product) {
        return (
            <section className="product-details-page">
                <div className="container">
                    <div className="product-not-found-card">
                        <div className="product-not-found-icon">
                            <Search size={30} strokeWidth={1.7} />
                        </div>

                        <span className="not-found-eyebrow">
                            PRODUIT INTROUVABLE
                        </span>

                        <h1>Ce produit n'est pas disponible</h1>

                        <p>
                            Le produit que vous recherchez n'existe pas
                            ou n'est plus disponible dans notre boutique.
                        </p>

                        <Link to="/shop" className="product-back-button">
                            <ArrowLeft size={17} />
                            Retour à la boutique
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="product-details-page">

            {/* SUCCESS NOTIFICATION */}

            {showNotification && (
                <div
                    className="cart-success-notification"
                    role="status"
                    aria-live="polite"
                >
                    <div className="cart-success-icon">
                        <Check size={21} strokeWidth={2.5} />
                    </div>

                    <div className="cart-success-content">
                        <strong>Produit ajouté au panier</strong>

                        <span>
                            {product.name}
                            {selectedVariant
                                ? ` — ${selectedVariant.name}`
                                : ""}
                            {" × "}
                            {quantity}
                        </span>
                    </div>

                    <Link to="/cart" className="cart-success-link">
                        Voir le panier
                        <ArrowRight size={14} />
                    </Link>
                </div>
            )}

            <div className="container">

                {/* BREADCRUMB */}

                <nav
                    className="product-breadcrumb"
                    aria-label="Fil d'Ariane"
                >
                    <Link to="/">Accueil</Link>
                    <ChevronRight size={14} />

                    <Link to="/shop">Boutique</Link>
                    <ChevronRight size={14} />

                    <span aria-current="page">{product.name}</span>
                </nav>

                {/* PRODUCT CONTENT */}

                <div className="product-details-layout">

                    {/* LEFT: PRODUCT GALLERY */}

                    <div className="product-gallery">

                        <div className="product-image-card">

                            {product.badge && (
                                <span className="product-detail-badge">
                                    {product.badge}
                                </span>
                            )}

                            <button
                                type="button"
                                className={`product-favorite ${
                                    isFavorite ? "active" : ""
                                }`}
                                onClick={handleFavorite}
                                aria-label={
                                    isFavorite
                                        ? "Retirer des favoris"
                                        : "Ajouter aux favoris"
                                }
                                aria-pressed={isFavorite}
                            >
                                <Heart
                                    size={21}
                                    strokeWidth={1.8}
                                    fill={isFavorite ? "currentColor" : "none"}
                                />
                            </button>

                            {productImages.length > 0 ? (
                                <img
                                    key={productImages[selectedImage]}
                                    src={productImages[selectedImage]}
                                    alt={product.name}
                                    className="product-detail-image"
                                    fetchPriority="high"
                                    decoding="async"
                                />
                            ) : (
                                <div className="product-no-image">
                                    <Camera size={42} strokeWidth={1.4} />
                                    <p>Image indisponible</p>
                                </div>
                            )}

                            {productImages.length > 1 && (
                                <div className="gallery-counter">
                                    {selectedImage + 1}
                                    <span>/</span>
                                    {productImages.length}
                                </div>
                            )}
                        </div>

                        {/* THUMBNAILS */}

                        {productImages.length > 1 && (
                            <div
                                className="product-thumbnails"
                                aria-label="Galerie du produit"
                            >
                                {productImages.map((image, index) => (
                                    <button
                                        key={`${image}-${index}`}
                                        type="button"
                                        className={`product-thumbnail ${
                                            selectedImage === index
                                                ? "active"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            handleImageSelect(index)
                                        }
                                        aria-label={`Afficher l'image ${
                                            index + 1
                                        }`}
                                        aria-pressed={
                                            selectedImage === index
                                        }
                                    >
                                        <img
                                            src={image}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="product-image-hint">
                            <BadgeCheck size={16} />
                            <span>
                                Sélectionné avec soin par TeacherShine
                            </span>
                        </div>
                    </div>

                    {/* RIGHT: PRODUCT INFORMATION */}

                    <div className="product-information">

                        {product.category && (
                            <div className="product-category">
                                {product.category}
                            </div>
                        )}

                        <h1 className="product-title">
                            {product.name}
                        </h1>

                        <div className="product-trust-label">
                            <BadgeCheck size={16} />
                            <span>Un produit sélectionné pour les enseignants</span>
                        </div>

                        {/* PRICE */}

                        <div className="product-price-section">
                            <span className="price-caption">
                                Prix du produit
                            </span>

                            <div className="product-price-container">
                                <strong className="product-price">
                                    {formatPrice(currentPrice)}
                                </strong>

                                {selectedVariant && (
                                    <span className="selected-price-label">
                                        {selectedVariant.name}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* DESCRIPTION */}

                        <p className="product-description">
                            {product.description ||
                                "Un produit pratique et soigneusement sélectionné pour accompagner les enseignants dans leur quotidien."}
                        </p>

                        {/* VARIANTS */}

                        {hasVariants && (
                            <div className="product-variants">

                                <div className="variant-header">
                                    <div>
                                        <h2 className="variant-label">
                                            Choisissez votre format
                                        </h2>

                                        <p className="variant-help">
                                            Sélectionnez l'option qui vous convient.
                                        </p>
                                    </div>

                                    {selectedVariant && (
                                        <span className="variant-selected">
                                            <Check size={13} />
                                            Sélectionné
                                        </span>
                                    )}
                                </div>

                                <div className="variant-options">
                                    {product.variants.map((variant) => {
                                        const isSelected =
                                            selectedVariant?.id === variant.id;

                                        return (
                                            <button
                                                key={variant.id}
                                                type="button"
                                                className={`variant-option ${
                                                    isSelected ? "selected" : ""
                                                }`}
                                                onClick={() =>
                                                    handleVariantSelect(variant)
                                                }
                                                aria-pressed={isSelected}
                                            >
                                                <span className="variant-radio">
                                                    {isSelected && (
                                                        <Check size={12} />
                                                    )}
                                                </span>

                                                <span className="variant-info">
                                                    <strong>
                                                        {variant.name}
                                                    </strong>

                                                    {variant.pages && (
                                                        <small>
                                                            {variant.pages} pages
                                                        </small>
                                                    )}
                                                </span>

                                                <span className="variant-price">
                                                    {formatPrice(variant.price)}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* AVAILABILITY */}

                        <div
                            className={`product-availability ${
                                !isAvailable ? "unavailable" : ""
                            }`}
                            role="status"
                        >
                            <span className="availability-dot" />

                            {isAvailable
                                ? "Disponible"
                                : "Actuellement indisponible"}
                        </div>

                        <div className="product-divider" />

                        {/* PURCHASE */}

                        <div className="product-purchase">

                            <div className="quantity-section">
                                <label className="quantity-label">
                                    Quantité
                                </label>

                                <div className="quantity-selector">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleQuantityChange(-1)
                                        }
                                        disabled={quantity <= 1}
                                        aria-label="Diminuer la quantité"
                                    >
                                        <Minus size={16} />
                                    </button>

                                    <span aria-live="polite">
                                        {quantity}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleQuantityChange(1)
                                        }
                                        disabled={quantity >= 99}
                                        aria-label="Augmenter la quantité"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="add-to-cart-button"
                                onClick={handleAddToCart}
                                disabled={!isAvailable}
                            >
                                <ShoppingCart size={19} />

                                <span>
                                    {isAvailable
                                        ? "Ajouter au panier"
                                        : "Indisponible"}
                                </span>

                                {isAvailable && (
                                    <ArrowRight size={17} />
                                )}
                            </button>
                        </div>

                        {/* PURCHASE SUMMARY */}

                        <div className="purchase-summary">
                            <div className="purchase-summary-left">
                                <span>Total produit</span>

                                <strong>
                                    {formatPrice(totalPrice)}
                                </strong>
                            </div>

                            <div className="purchase-summary-note">
                                <Truck size={15} />
                                Livraison : {DELIVERY_PRICE} DT
                            </div>
                        </div>

                        {/* SERVICES */}

                        <div className="product-services">

                            <div className="product-service">
                                <div className="service-icon">
                                    <Truck size={19} />
                                </div>

                                <div>
                                    <strong>Livraison en Tunisie</strong>
                                    <span>
                                        Frais de livraison : {DELIVERY_PRICE} DT
                                    </span>
                                </div>
                            </div>

                            <div className="product-service">
                                <div className="service-icon">
                                    <PackageCheck size={19} />
                                </div>

                                <div>
                                    <strong>Commande simple</strong>
                                    <span>
                                        Un processus de commande facile et rapide
                                    </span>
                                </div>
                            </div>

                            <Link
                                to="/contact"
                                className="product-service service-contact"
                            >
                                <div className="service-icon">
                                    <CircleHelp size={19} />
                                </div>

                                <div>
                                    <strong>Besoin d'aide ?</strong>
                                    <span>Notre équipe est à votre écoute</span>
                                </div>

                                <ArrowRight
                                    size={16}
                                    className="service-arrow"
                                />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* PRODUCT DESCRIPTION */}

                <section className="product-extra-section">

                    <div className="product-extra-card">
                        <div className="product-extra-header">

                            <div className="extra-number">01</div>

                            <div>
                                <span className="extra-label">
                                    À PROPOS DU PRODUIT
                                </span>

                                <h2>
                                    Découvrez votre produit
                                </h2>
                            </div>
                        </div>

                        <p>
                            {product.description ||
                                "Ce produit a été sélectionné pour son côté pratique et son utilité dans le quotidien des enseignants."}
                        </p>
                    </div>

                    <div className="product-help-card">
                        <div className="help-card-icon">
                            <CircleHelp size={23} />
                        </div>

                        <div>
                            <h3>Une question sur ce produit ?</h3>

                            <p>
                                Notre équipe est disponible pour vous
                                accompagner avant votre commande.
                            </p>

                            <Link to="/contact">
                                Nous contacter
                                <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* BACK TO SHOP */}

                <div className="product-back-shop">
                    <Link to="/shop">
                        <ArrowLeft size={17} />
                        Continuer mes achats
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default ProductDetails;
