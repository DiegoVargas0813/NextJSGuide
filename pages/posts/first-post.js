import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/layout';
import Script from 'next/script';
 
export default function FirstPost() {
  return (
    <Layout> {/*Componente Layout y Head añadidos*/}
      <Head> {/*Con este componente podemos definir la metadata de la pagina. */ }
        <title>First Post</title>
      </Head>
      <Script 
        src="https://connect.facebook.net/en_US/sdk.js"
        strategy="lazyOnload" // Carga solo cuando sea facil de hacer . Script solo esta aqui como ejemplo, no se usa.
        onLoad={() => // Una vez cargado... mensaje en consola.
          console.log(`script loaded correctly, window.FB has been populated`)
        }
      /> {/*Con este componente damos una estrategia mas especifica de como cargar un script. */}
      <h1>First Post</h1>
      <h2>
        <Link href="/">← Back to home</Link>
      </h2>
    </Layout>
  );
}