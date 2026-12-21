import { Link, useParams } from 'react-router-dom';
import { PRODUCTS, getProduct } from '../data/catalog';
import { SHOP_PRODUCTS, getShopProduct } from '../data/shop';
import FamilyProductView from '../components/FamilyProductView';
import ShopProductDetail from '../components/shop/ShopProductDetail';

/** Fiche produit : résout d'abord un produit constructeur, sinon une famille de solutions. */
export default function ProductDetailPage() {
  const { slug } = useParams();
  const shopProduct = getShopProduct(slug);

  if (shopProduct) {
    return <ShopProductDetail product={shopProduct} />;
  }

  const family = getProduct(slug);

  if (family) {
    return <FamilyProductView product={family} />;
  }

  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="text-outline font-display text-7xl font-bold leading-none">404</span>
      <h1 className="mt-6 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
        Ce produit n’est pas (ou plus) au catalogue.
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-mist">
        Le lien est peut-être incomplet. Parcourez les {SHOP_PRODUCTS.length} produits constructeurs et les{' '}
        {PRODUCTS.length} familles de solutions disponibles, ou décrivez-nous directement votre besoin.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/boutique/produits" className="btn-primary">
          Retour à la boutique
        </Link>
        <Link to="/contact" className="btn-outline">
          Nous contacter
        </Link>
      </div>
    </section>
  );
}
