import styles from './Content.module.css'
function Content(){
    return(
        <div className={styles.ct}>
            <p>
                <b><u>PRICE PLANS</u></b>
            </p>
            <div class="row">
  <div class="col">
    <div class="card">
      <div class="card-body">
        <h5 class="card-title">Basic</h5>
        <p class="card-text"><b>RS:499 / MONTH</b></p>
        <p class="card-text">- 2 User</p>
        <p class="card-text">- 1 Device</p>
        <p class="card-text">- mobile plan</p>
        <a href="#" class="btn btn-primary">choose plan</a>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card">
      <div class="card-body">
         <h5 class="card-title">Standard</h5>
        <p class="card-text"><b>RS:999 / MONTH</b></p>
        <p class="card-text">- 4 User</p>
        <p class="card-text">- 3 Device</p>
        <p class="card-text">- mobile,laptop,tablet plan</p>
        <a href="#" class="btn btn-primary">choose plan</a>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card">
      <div class="card-body">
       <h5 class="card-title">Premium</h5>
        <p class="card-text"><b>RS:1499/ MONTH</b></p>
        <p class="card-text">- 7 User</p>
        <p class="card-text">- 7 Device</p>
        <p class="card-text">- mobile,laptop,tablet,tv plan</p>
        <a href="#" class="btn btn-primary">choose plan</a>
      </div>
    </div>
  </div>
</div>
        </div>
    )
}
export default Content