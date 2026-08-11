import Hero from "../components/Hero";
import Categories from "../components/Categories";
import LatestProducts from "../components/LatestProducts";
import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <>
      <Helmet>
        <title>VELORIA | Discover your type of VELORIA</title>

        <meta
          name="description"
          content="VELORIA is the best Perfum shop to buy and choose your perfume from  including Floral, Citrus, Fruity, Woody and Oriental."
        />

        <meta
          name="keywords"
          content="VELORIA, Dior perfumes, Arab Man perfum, Arab women perfume, Oud perfumes, Floral perfumes, Citrus perfumes, Fruity perfumes, Woody perfumes, Oriental perfumes"
        />

        <meta property="og:title" content="VELORIA" />

        <meta
          property="og:description"
          content="Buy and sell premium digital products."
        />

        <meta property="og:type" content="website" />
      </Helmet>

      <Hero />

      <Categories />

      <LatestProducts />
    </>
  );
}

export default Home;