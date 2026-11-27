import styles from './Input.module.css'
function Input({values}){
    return (
        <input type="text" value={values} className={styles.text}/>
    )
}
export default Input