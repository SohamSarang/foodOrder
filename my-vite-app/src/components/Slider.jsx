function Slider() {
  return (
    <div>
      <div className="hero bg-light p-5 text-center">
        <h1>Welcome to Online Canteen</h1>
        <p>Delicious food delivered to your doorstep</p>
        <img src="public/image/bg.jpg" alt="Welcome" className="img-fluid" style={{maxHeight: '400px'}} />
      </div>

      <div className="container mt-5">
        <h2>Featured Dishes</h2>
        <div className="row">
          <div className="col-md-4">
            <div className="card">
              <img src="public/image/bhaji chapati.jpg" className="card-img-top" alt="Bhaji Chapati" />
              <div className="card-body">
                <h5 className="card-title">Bhaji Chapati</h5>
                <p className="card-text">Delicious vegetable curry with chapati.</p>
                <a href="#" className="btn btn-primary">Order Now</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <img src="public/image/misal.jpg" className="card-img-top" alt="Misal Pav" />
              <div className="card-body">
                <h5 className="card-title">Misal Pav</h5>
                <p className="card-text">Spicy curry topped with pav bread.</p>
                <a href="#" className="btn btn-primary">Order Now</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <img src="public/image/juice.jpg" className="card-img-top" alt="Fresh Juice" />
              <div className="card-body">
                <h5 className="card-title">Fresh Juice</h5>
                <p className="card-text">Refreshing fruit juices.</p>
                <a href="#" className="btn btn-primary">Order Now</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}



export default Slider
