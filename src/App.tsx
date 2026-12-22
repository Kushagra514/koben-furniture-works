import React, { useState } from 'react';
import { PRODUCTS, ROOM_SCENES } from './data/catalog';
import type {
  CartItem,
  Currency,
  MaterialFinish,
  MeasureUnit,
  Product,
  SpecItem,
} from './types/furniture';
import { formatDimensionTriplet } from './utils/format';
import { Header } from './components/Header';
import { RoomExplorerHero } from './components/RoomExplorerHero';
import { CollectionSection } from './components/CollectionSection';
import { CustomConfigurator } from './components/CustomConfigurator';
import { CraftAndJoinery } from './components/CraftAndJoinery';
import { TradeProgramSection } from './components/TradeProgramSection';
import { Footer } from './components/Footer';
import { ProductDetailDrawer } from './components/ProductDetailDrawer';
import { CartDrawer } from './components/CartDrawer';
import { SpecSheetDrawer } from './components/SpecSheetDrawer';

const INITIAL_SPEC_ITEMS: SpecItem[] = [
  {
    key: 'hav-modular-sofa::hav-fjord',
    productId: PRODUCTS[0].id,
    name: PRODUCTS[0].name,
    category: PRODUCTS[0].category,
    finishName: PRODUCTS[0].finishes[0].name,
    dimensionsTextCm: formatDimensionTriplet(
      PRODUCTS[0].dimensions.widthCm,
      PRODUCTS[0].dimensions.depthCm,
      PRODUCTS[0].dimensions.heightCm,
      'cm'
    ),
    dimensionsTextIn: formatDimensionTriplet(
      PRODUCTS[0].dimensions.widthCm,
      PRODUCTS[0].dimensions.depthCm,
      PRODUCTS[0].dimensions.heightCm,
      'in'
    ),
    unitPriceEur: PRODUCTS[0].basePriceEur + PRODUCTS[0].finishes[0].priceDeltaEur,
    roomZone: 'Living space',
    quantity: 1,
    image: PRODUCTS[0].primaryImage,
  },
  {
    key: 'kilde-round-dining-table::kil-oiled-oak',
    productId: PRODUCTS[2].id,
    name: PRODUCTS[2].name,
    category: PRODUCTS[2].category,
    finishName: PRODUCTS[2].finishes[0].name,
    dimensionsTextCm: formatDimensionTriplet(
      PRODUCTS[2].dimensions.widthCm,
      PRODUCTS[2].dimensions.depthCm,
      PRODUCTS[2].dimensions.heightCm,
      'cm'
    ),
    dimensionsTextIn: formatDimensionTriplet(
      PRODUCTS[2].dimensions.widthCm,
      PRODUCTS[2].dimensions.depthCm,
      PRODUCTS[2].dimensions.heightCm,
      'in'
    ),
    unitPriceEur: PRODUCTS[2].basePriceEur + PRODUCTS[2].finishes[0].priceDeltaEur,
    roomZone: 'Dining area',
    quantity: 1,
    image: PRODUCTS[2].primaryImage,
  },
];

export const App: React.FC = () => {
  const [currency, setCurrency] = useState<Currency>('EUR');
  const [unit, setUnit] = useState<MeasureUnit>('cm');
  const [searchQuery, setSearchQuery] = useState('');

  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [inspectedFinish, setInspectedFinish] = useState<MaterialFinish | undefined>(undefined);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const [specItems, setSpecItems] = useState<SpecItem[]>(INITIAL_SPEC_ITEMS);
  const [specOpen, setSpecOpen] = useState(false);

  const vesterBaseProduct =
    PRODUCTS.find((p) => p.id === 'vester-swivel-lounge') || PRODUCTS[1];

  const handleInspectProduct = (product: Product, finish?: MaterialFinish) => {
    setInspectedProduct(product);
    setInspectedFinish(finish || product.finishes[0]);
  };

  const handleAddToCart = (product: Product, finish: MaterialFinish) => {
    const key = `${product.id}::${finish.id}`;
    const unitPriceEur = product.basePriceEur + finish.priceDeltaEur;
    const image = finish.imageOverride || product.primaryImage;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          designer: product.designer,
          finishName: finish.name,
          swatchHex: finish.swatchHex,
          unitPriceEur,
          quantity: 1,
          image,
          leadTimeText: product.leadTimeText,
        },
      ];
    });
  };

  const handleAddCustomToCart = (customItem: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === customItem.key);
      if (existing) {
        return prev.map((i) =>
          i.key === customItem.key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, customItem];
    });
  };

  const handleUpdateCartQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const isInSpec = (productId: string) =>
    specItems.some((item) => item.productId === productId);

  const handleToggleSpec = (product: Product, finish: MaterialFinish) => {
    setSpecItems((prev) => {
      const exists = prev.some((i) => i.productId === product.id);
      if (exists) {
        return prev.filter((i) => i.productId !== product.id);
      }
      const zone: SpecItem['roomZone'] =
        product.category === 'Tables'
          ? 'Dining area'
          : product.category === 'Storage'
          ? 'Work studio'
          : 'Living space';

      return [
        ...prev,
        {
          key: `${product.id}::${finish.id}`,
          productId: product.id,
          name: product.name,
          category: product.category,
          finishName: finish.name,
          dimensionsTextCm: formatDimensionTriplet(
            product.dimensions.widthCm,
            product.dimensions.depthCm,
            product.dimensions.heightCm,
            'cm'
          ),
          dimensionsTextIn: formatDimensionTriplet(
            product.dimensions.widthCm,
            product.dimensions.depthCm,
            product.dimensions.heightCm,
            'in'
          ),
          unitPriceEur: product.basePriceEur + finish.priceDeltaEur,
          roomZone: zone,
          quantity: 1,
          image: finish.imageOverride || product.primaryImage,
        },
      ];
    });
  };

  const handleSaveCustomToSpec = (product: Product, finish: MaterialFinish) => {
    const key = `${product.id}::${finish.id}`;
    setSpecItems((prev) => {
      if (prev.some((i) => i.key === key)) return prev;
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: `${product.name} (Custom)`,
          category: product.category,
          finishName: finish.name,
          dimensionsTextCm: formatDimensionTriplet(
            product.dimensions.widthCm,
            product.dimensions.depthCm,
            product.dimensions.heightCm,
            'cm'
          ),
          dimensionsTextIn: formatDimensionTriplet(
            product.dimensions.widthCm,
            product.dimensions.depthCm,
            product.dimensions.heightCm,
            'in'
          ),
          unitPriceEur: product.basePriceEur + finish.priceDeltaEur,
          roomZone: 'Living space',
          quantity: 1,
          image: finish.imageOverride || product.primaryImage,
        },
      ];
    });
    setSpecOpen(true);
  };

  const handleMoveSpecToBag = () => {
    setCartItems((prev) => {
      const next = [...prev];
      for (const spec of specItems) {
        const existing = next.find((c) => c.key === spec.key);
        if (existing) {
          existing.quantity += spec.quantity;
        } else {
          next.push({
            key: spec.key,
            productId: spec.productId,
            name: spec.name,
            designer: 'Koben Studio',
            finishName: spec.finishName,
            swatchHex: '#234B6E',
            unitPriceEur: spec.unitPriceEur,
            quantity: spec.quantity,
            image: spec.image,
            leadTimeText: 'Scheduled via project specification list',
          });
        }
      }
      return next;
    });
    setSpecOpen(false);
    setCartOpen(true);
  };

  const totalBagCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F6F7F5] text-[#1A1F1C]">
      <Header
        currency={currency}
        onCurrencyChange={setCurrency}
        unit={unit}
        onUnitChange={setUnit}
        cartCount={totalBagCount}
        specCount={specItems.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenSpec={() => setSpecOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        <RoomExplorerHero
          scenes={ROOM_SCENES}
          products={PRODUCTS}
          currency={currency}
          unit={unit}
          onInspectProduct={handleInspectProduct}
          onAddToCart={handleAddToCart}
          onToggleSpec={handleToggleSpec}
          isInSpec={isInSpec}
        />

        <CollectionSection
          products={PRODUCTS}
          currency={currency}
          unit={unit}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onInspectProduct={handleInspectProduct}
          onAddToCart={handleAddToCart}
          onToggleSpec={handleToggleSpec}
          isInSpec={isInSpec}
        />

        <CustomConfigurator
          baseProduct={vesterBaseProduct}
          currency={currency}
          unit={unit}
          onAddCustomToCart={handleAddCustomToCart}
          onSaveCustomToSpec={handleSaveCustomToSpec}
        />

        <CraftAndJoinery />

        <TradeProgramSection onOpenSpec={() => setSpecOpen(true)} />
      </main>

      <Footer />

      <ProductDetailDrawer
        product={inspectedProduct}
        initialFinish={inspectedFinish}
        currency={currency}
        unit={unit}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleSpec={handleToggleSpec}
        isInSpec={isInSpec}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        currency={currency}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemove={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />

      <SpecSheetDrawer
        open={specOpen}
        items={specItems}
        currency={currency}
        unit={unit}
        onClose={() => setSpecOpen(false)}
        onUpdateZone={(key, roomZone) =>
          setSpecItems((prev) =>
            prev.map((item) => (item.key === key ? { ...item, roomZone } : item))
          )
        }
        onUpdateQty={(key, quantity) =>
          setSpecItems((prev) =>
            prev.map((item) => (item.key === key ? { ...item, quantity } : item))
          )
        }
        onRemove={(key) => setSpecItems((prev) => prev.filter((item) => item.key !== key))}
        onMoveAllToBag={handleMoveSpecToBag}
      />
    </div>
  );
};

export default App;
