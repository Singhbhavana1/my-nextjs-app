
import "@/styles/globals.css";
import Layout from "../components/Layout";
import { UserProvider } from "../contexts/UserContext";

export default function App({ Component, pageProps }) {
  return (
    <UserProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </UserProvider>
  );
}
