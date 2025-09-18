import styles from "./Cart.module.css";


const Cartcount = ({ count }) => {
  return (
    <div className={styles.cart}>
    <h2>Cart Count: {count}</h2>
    </div>
  )
}

export default Cartcount;
