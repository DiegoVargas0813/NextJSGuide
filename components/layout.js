import styles from './layout.module.css'; //Importamos el modulo css del componente.

export default function Layout({ children }) { //Funcion base
  return <div className={styles.container}>{children}</div>; // El div con {children} basicamente indicara donde es que se deben cargar los componentes hijos de este.
  // Le indicamos que es la clase "container" dentro del modulo styles.
}