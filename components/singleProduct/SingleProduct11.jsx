"use client";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Slider4 from "./sliders/Slider4";
import BreadCumb from "./BreadCumb";
import Star from "../common/Star";
import Size from "./Size";
import Description from "./Description";
import AdditionalInfo from "./AdditionalInfo";
import Reviews from "./Reviews";
import Clolor2 from "./Clolor2";
import ShareComponent from "../common/ShareComponent";
import { useContextElement } from "@/context/Context";
import he from 'he';
import { useLocale, useTranslations } from "next-intl";
import { useMenu } from '@/context/MenuContext';
import RelatedSlider from "./RelatedSlider";

export default function SingleProduct11({ category, subcategory, product: initialProduct, relatedProds }) {
  const { isLoading: isMenuLoading, error: isMenuError, currency } = useMenu();
  const { cartProducts, setCartProducts, addProductToCart } = useContextElement();
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);
  const locale = useLocale();
  const t = useTranslations();
  const [product, setProduct] = useState(initialProduct ?? {});
  const [isLiveLoading, setIsLiveLoading] = useState(true);

  useEffect(() => {
        if (initialProduct?.product_id !== product?.product_id) {
            setProduct(initialProduct);
        }

        const fetchLiveStatus = async () => {
            if (!initialProduct?.product_id) {
                setIsLiveLoading(false);
                return;
            }

            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}api/products/live-status`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ product_ids: [initialProduct.product_id] }),
                });

                if (!response.ok) return;

                const liveData = await response.json();
                
                // If we got data back for this ID
                if (Array.isArray(liveData) && liveData.length > 0) {
                    const liveItem = liveData[0];
                    setProduct(prev => ({
                        ...prev,
                        product_qty: liveItem.product_qty,
                        price: liveItem.price,
                        sale_price: liveItem.sale_price,
                        discount: liveItem.discount,
                        maximum_order_quantity: liveItem.maximum_order_quantity
                    }));
                }
            } catch (err) {
                console.error("Live product hydration failed", err);
            } finally {
                setIsLiveLoading(false);
            }
        };

        fetchLiveStatus();
    }, [initialProduct?.product_id]);

  const isIncludeCard = () => {
    const item = cartProducts.filter((elm) => elm.product_id == product.product_id)[0];
    return item;
  };

  const setQuantityCartItem = (id, quantity, maxOrderQty) => {
    const qty = Number(quantity);
    const stock = Number(product.product_qty);
    const maxOrder = Number(maxOrderQty);

    const limit = (maxOrder && maxOrder > 0) ? maxOrder : stock;
    const isValid = qty <= stock && qty <= limit;

    if (isIncludeCard()) {
      if (isValid) {
        setError(null);
        const items = [...cartProducts];
        const itemIndex = items.findIndex((elm) => elm.product_id == id);

        if (itemIndex !== -1) {
          items[itemIndex] = { ...items[itemIndex], quantity, };
        }
        
        setCartProducts(items);
      } else {
        // FAILURE: Show specific error
        const errorMsg = qty > stock ? "Quantity is more than available quantity" : `Maximum allowed quantity is ${limit}`;
        setError(errorMsg);
      }
    } else {
      if (isValid) {
        setQuantity(qty);
        setError(null); // Clear error if valid
      } else {
        // Cap the value to the max allowed so user doesn't get stuck
        const errorMsg = qty > stock ? "Quantity is more than available quantity" : `Maximum allowed quantity is ${limit}`;
        setError(errorMsg);
      }
    }
  }

  const addToCart = () => {
    if (!isIncludeCard()) {
      const item = {...product, category_name: capitalizeEachWord(category.split('-').join(' ')), subcategory_name: capitalizeEachWord(subcategory.split('-').join(' '))};
      item.quantity = quantity;
      addProductToCart(item);
    }
  };

  function cleanProductName(productName) {
    // Step 1: Remove any non-alphanumeric characters except for spaces
    const dynamicKey = productName.replace(/[^a-zA-Z0-9\s]/g, '') + ' Description';
  
    // Step 2: Words to remove
    const wordsToRemove = ['&', ' &', '& ', ' & ', 'amp', ' amp', 'amp ', ' amp ', ';', ' ;', '; ', ' ; '];
  
    // Step 3: Remove the words from the dynamic key (case insensitive)
    let cleanString = dynamicKey;
    wordsToRemove.forEach(word => {
      const regex = new RegExp(word, 'gi'); // 'gi' for global and case-insensitive replacement
      cleanString = cleanString.replace(regex, '');
    });
  
    // Step 4: Replace multiple spaces with a single space
    cleanString = cleanString.replace(/\s+/g, ' ').trim(); // Trim to remove leading/trailing spaces
  
    return cleanString;
  }

  function capitalizeEachWord(str) {
    return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
  }

  const price = (elm) => {
    const currentUTC = new Date(); // Current UTC time
    const currentGST = new Date(currentUTC.getTime() + (4 * 60 * 60 * 1000)); // Add 4 hours for GST
    const current_date_time = currentGST.toISOString().slice(0, 19).replace("T", " ");
    if(elm?.discount) {
     if (new Date(current_date_time) >= new Date(elm.discount.start_date) && new Date(current_date_time) <= new Date(elm.discount.end_date)) {
        
        if (elm.discount.discount_type === "percent") {
          return (
            <>
              <span className="money price price-old">{ currency.symbol }{elm?.price}</span> 
              <span className="money price price-sale"> { currency.symbol }{(elm.price - (elm.price / 100 * elm.discount.value)).toFixed(currency.decimals)}</span>
            </>
          );
        } else if (elm.discount.discount_type === "amount") {
          return (
            <>
              <span className="money price price-old">{ currency.symbol }{elm?.price}</span> 
              <span className="money price price-sale"> { currency.symbol }{(elm.price - elm.discount.value).toFixed(currency.decimals)}</span>
            </>
          );
        }

      } else {
        return <span className="money price">{elm?.price}{ currency.symbol }</span>;
      }
    } else if(elm?.sale_price) {
      return <><span className="money price price-sale">{ currency.symbol }{(elm.price - (elm.price / 100 * elm.sale_price)).toFixed(currency.decimals)}</span><span className="money price price-old">{ currency.symbol }{elm?.price}</span> </>;
    } else {
      return <span className="money price">{elm?.price}{ currency.symbol }</span>;
    }
  };

  if (isMenuLoading && !initialProduct?.product_id) {
    return (
      <div className="container product-single pt-4 pb-5">
        <div className="row">
          <div className="col-lg-7 mb-4 mb-lg-0">
            <div className="skeleton-bar" style={{ height: '500px', width: '100%', background: '#f5f5f5', borderRadius: '4px' }}></div>
            <div className="d-flex justify-content-center gap-3 mt-3">
               {[1, 2, 3, 4].map(i => (
                 <div key={i} className="skeleton-bar" style={{ height: '80px', width: '80px', background: '#f5f5f5', borderRadius: '4px' }}></div>
               ))}
            </div>
          </div>
          <div className="col-lg-5 pt-lg-4">
             <div className="skeleton-bar mb-4" style={{ height: '30px', width: '70%', background: '#f5f5f5', borderRadius: '4px' }}></div>
             <div className="skeleton-bar mb-4" style={{ height: '24px', width: '40%', background: '#f5f5f5', borderRadius: '4px' }}></div>
             <div className="skeleton-bar mb-5" style={{ height: '100px', width: '100%', background: '#f5f5f5', borderRadius: '4px' }}></div>
             <div className="skeleton-bar" style={{ height: '50px', width: '100%', background: '#f5f5f5', borderRadius: '4px' }}></div>
          </div>
        </div>
        <div className="mt-5 py-5" style={{ background: '#1a1a1a', width: '100vw', marginLeft: 'calc(-50vw + 50%)', position: 'relative' }}>
           <div className="container">
             <div className="skeleton-bar mb-5" style={{ height: '40px', width: '30%', background: '#333', borderRadius: '2px' }}></div>
             <div className="skeleton-bar mb-5" style={{ height: '60px', width: '100%', background: '#333', borderRadius: '2px' }}></div>
             <div className="skeleton-bar mb-5" style={{ height: '40px', width: '30%', background: '#333', borderRadius: '2px' }}></div>
             <div className="skeleton-bar mb-5" style={{ height: '60px', width: '100%', background: '#333', borderRadius: '2px' }}></div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {product?.product_id ? <><section className="product-single container product-single__type-9">
        <div className="row">
          <div className="col-lg-7">
            <Slider4 product={ product }/>
          </div>
          <div className="col-lg-5">
            <div className="d-flex justify-content-between mb-4 pb-md-2">
              <div className="breadcrumb mb-0 d-none d-md-block flex-grow-1">
                <BreadCumb category={ category } subcategory={ subcategory }/>
              </div>
            </div>
            <div className="d-flex flex-column justify-content-between mb-2 mb-md-4">
              <h1 className="product-single__name">
                {locale === "ar"
                  ? he.decode(
                      product?.product_name_ar ||
                      product?.product_name ||
                      ""
                    )
                  : he.decode(product?.product_name || "")}
              </h1>
              <div className="product-single__price m-0">
                {isLiveLoading ? (
                  <div className="skeleton-bar" style={{ height: '32px', width: '100px', background: '#f5f5f5', borderRadius: '4px' }}></div>
                ) : (
                  price(product)
                )}
              </div>
            </div>
            <div dangerouslySetInnerHTML={{
                __html: (() => {
                  let translatedDesc = "";
                  try {
                    if (product?.product_name) {
                      translatedDesc = t.raw(cleanProductName(product.product_name));
                    }
                  } catch (e) {
                    translatedDesc = "";
                  }

                  if (locale === "ar") {
                    if (product?.description_ar && product.description_ar !== "null") return product.description_ar;
                    if (product?.description && product.description !== "null") return product.description;
                    if (translatedDesc && translatedDesc !== "null") return translatedDesc;
                    return "";
                  } else {
                    if (product?.description && product.description !== "null") return product.description;
                    if (translatedDesc && translatedDesc !== "null") return translatedDesc;
                    return "";
                  }
                })()
              }}></div>
            <h6 style={{ color: "red" }}>{error && error}</h6>
            <form onSubmit={(e) => e.preventDefault()}>
              {isLiveLoading ? (
                <div className="skeleton-bar" style={{ height: '50px', width: '100%', background: '#f5f5f5', borderRadius: '4px', marginBottom: '20px' }}></div>
              ) : product.product_qty > 0 ? (
              <div className="product-single__addtocart">
                {isIncludeCard() ? (
                  <div className="qty-control position-relative w-100">
                    <div
                      onClick={() => {
                        const currentQty=isIncludeCard()?.quantity ?? quantity;
                        if (currentQty <= 1) {
                            // If quantity is 1 and user clicks -, remove from cart
                            const items = [...cartProducts];
                            const filteredItems = items.filter((elm) => elm.product_id != product.product_id);
                            setCartProducts(filteredItems);
                        } else {
                            setQuantityCartItem(
                              product.product_id,
                              currentQty - 1,
                              product?.maximum_order_quantity
                            );
                        }
                      }}
                      className="qty-control__reduce"
                    >
                      -
                    </div>
                    <input
                      type="number"
                      name="quantity"
                      value={
                        isIncludeCard() ? isIncludeCard().quantity : quantity
                      }
                      min="1"
                      onChange={(e) =>
                        setQuantityCartItem(product.product_id, e.target.value, product?.maximum_order_quantity)
                      }
                      className="qty-control__number text-center"
                      readOnly
                    />
                    <div
                      onClick={() =>
                        setQuantityCartItem(
                          product.product_id,
                          isIncludeCard()?.quantity + 1 || quantity + 1,
                          product?.maximum_order_quantity
                        )
                      }
                      className="qty-control__increase"
                    >
                      +
                    </div>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="btn btn-primary btn-addtocart js-open-aside w-100 m-0"
                    onClick={() => addToCart()}
                  >
                    {t("Add to Cart")}
                  </button>
                )}
              </div>
              ):(
                <div className="out-of-stock">
                  <span className="badge fs-5 text-uppercase">Out of Stock</span>
                  <p className="text-red mt-2">
                    This product is currently unavailable.
                  </p>
                </div>
              )}
            </form>
            <div className="product-single__addtolinks">
              <ShareComponent title={product.product_name} />
            </div>
            <div className="product-single__meta-info">
              <div className="meta-item">
                <label>{t("Estimated delivery:")}</label>
                <span> {t("3 to 5 days")}</span>
              </div>
              <div className="meta-item">
                <label>{t("Categories")}:</label>
                <span> { t(capitalizeEachWord(category.split('-').join(' '))) }, { t(capitalizeEachWord(subcategory.split('-').join(' '))) }</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="product-single product-single__type-9 bg-dark text-white d-flex align-items-center justify-content-center p-5">
        <div className="product-single__details-list">
          <h2 className="product-single__details-list__title text-white">
            Description
          </h2>
          <div className="product-single__details-list__content text-white">
             <Description product={ product } product_name={ product.product_name }/>
          </div>
          <h2 className="product-single__details-list__title text-white">
           {category === "gift-sets" ? "Gift Set Contains" : "Fragrance Notes"}
          </h2>
          <div className="product-single__details-list__content text-white">
           {(() => {
             let videoUrl = null;
             let videoTitle = null;
             if (product?.video) {
               try {
                 const parsed = JSON.parse(product.video);
                 videoUrl = parsed?.[0]?.[0]?.value || null;
                 videoTitle = parsed?.[0]?.[1]?.value || null;
               } catch (e) {}
             }
             return <AdditionalInfo product={product} product_name={product.product_name} video={videoUrl} title={videoTitle} />;
           })()}
          </div>
        </div>
      </section>
      {relatedProds?.length > 0 && (
        <RelatedSlider relatedProds={relatedProds} isLiveLoading={isMenuLoading} />
      )}
      </> : <div className="container py-5 text-center"><h2>{t("Product not found")}</h2></div>}
    </>
  );
}
