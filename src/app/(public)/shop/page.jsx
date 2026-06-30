import OnlineShop from "../../../components/shop-page/OnlineShop";

function ShopPage() {
  return (
      <div className="w-full min-h-screen">
          <h1 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-[#076986] py-8">
              Tienda Online
          </h1>
          <OnlineShop />
      </div>
  );
}

export default ShopPage;