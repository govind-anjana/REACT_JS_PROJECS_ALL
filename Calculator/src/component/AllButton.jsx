import styles from './AllButton.module.css'
const AllButton=({clicks})=>{
    const arr=["C",1,2,"+",3,4,"-",5,6,"*",7,8,"=",9,0];
    return (
        <div className={styles.Allbutton}>
        {
            arr.map(i=> <button key={i} onClick={()=>clicks(i)}>{i}</button>)
        }
       </div>
    )
}
export default AllButton