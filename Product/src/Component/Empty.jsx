import React from 'react'
import styles from './Empty.module.css'
function Empty() {
  return (
    <div className={styles.header}>
     <div className={`${styles.main} border border-1 shadow-xl rounded-2`}> 
     <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt='Loading' title='Empty card'/>
     <h3>Missing Cart items?</h3>
     <p className='fst-italic'>Login to see the items you added previously</p>
     <button type="button" className={`${styles.btn} btn btn-info` }>Login</button>
     </div>

    </div>
    
  )
}

export default Empty