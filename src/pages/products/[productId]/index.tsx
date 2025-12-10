import { GetStaticProps, GetStaticPaths } from "next";
import { useRouter } from "next/router";
import { Card, Container } from "@mui/material";
import Image from "next/image";
import ProductService from "@/services/product-services";


interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const products = await ProductService.getProduct();

  const paths = products.map((product: Product) => ({
    params: { productId: product.id.toString() },
  }));

  return { paths, fallback: "blocking" };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const productId = params?.productId;
  if (!productId) {
    return { notFound: true };
  }
  const product = await ProductService.getProductById(productId);
  if (!product) {
    return { notFound: true };
  }

  return { props: { product } };
};


function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();

  if (router.isFallback) {
    return <p>Loading...</p>;
  }

  return (
    <Container maxWidth="sm">
      <Card style={{ padding: "20px", textAlign: "center" }}>
        <Image
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          style={{ borderRadius: "8px" }}
        />
        <h1>{product.title}</h1>
        <p>{product.description}</p>
      </Card>
    </Container>
  );
}

export default ProductDetail;
