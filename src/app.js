import { ApolloProvider } from "@apollo/client";
import client from "../apolloClient";
import { LanguageProvider } from "../context/LanguageContext";
import "../styles/globals.css";

export default function MyApp({ Component, pageProps }) {
  return (
    <ApolloProvider client={client}>
      <LanguageProvider>
        <Component {...pageProps} />
      </LanguageProvider>
    </ApolloProvider>
  );
}
