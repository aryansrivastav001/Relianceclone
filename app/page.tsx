import React from 'react'
import Button from 'react-bootstrap/Button';

function page() {
  return (
    <>
    <style type="text/css">
      {`
        .hero-title {
          font-size: 22px;
        }
        .hero-btn {
          font-size: 12px;
          padding: 5px 10px;
          color: white !important;
          border-color: rgb(156, 139, 75) !important;
          border-radius: 15px !important;
        }
        .hero-btn:hover {
          background-color: rgb(156, 139, 75) !important;
          color: white !important;
        }
        @media (min-width: 768px) {
          .hero-title {
            font-size: 45px;
          }
          .hero-btn {
            font-size: 16px;
            padding: 6px 12px;
          }
        }
        @media (min-width: 992px) {
          .hero-title {
            font-size: 60px;
          }
        }
      `}
    </style>
    {/*hero sectionn*/}
    <div className="container-fluid m-0 p-0 position-relative">
      <img src="images/building.jpg" className='img-fluid w-100'/>
    <div className="position-absolute top-50 start-0 translate-middle-y ms-3 ms-md-5 text-center mt-5 mt-md-0">
      <h1
       className="hero-title"
       style={{fontWeight:"600",color:"white"}}
         >
          Growth is Life</h1>
          <hr className="my-2 my-md-4" style={{borderTop:"2px solid white", width:"100%", margin: "auto"}}/>

            <Button variant="outline-warning" className="hero-btn">About us</Button>
            <Button variant="outline-warning" className="ms-3 ms-md-5 hero-btn">our history</Button>
    </div>
    </div>

    {/*wecare  sectionn*/}
    <div className="container-fluid  d-flex justify-content-center"style={{background:"pink"}}>
      <img src="images/we-care.png"className='img-fluid  mt-5' alt="" />
    </div>
      <div className="container-fluid pb-3 text-center"style={{background:"pink"}}>
        <h3>Reliance Industries Limited is a Fortune 500® company<br/>
            and the largest private sector corporation in India.</h3>
      </div>

      {/*foundation section*/}
      <div className="container-fluid p-5"
        style={{backgroundColor:"rgb(156,139,75)"}}
        >
       <div className="row">
        <div className="col-12 col-lg-4 p-5"style={{backgroundColor:"white"}}>
        <img src="images/reliane foundation.jpg"/>

        <p style={{marginTop:"10px"}}>Founded in 2010 under the leadership of Nita M. Ambani, Reliance Foundation tackles some of India’s most pressing </p>
        <p>developmental challenges with meaningful and innovative interventions. It is India’s largest corporate foundation and has positively impacted the lives of 86 million people.</p>
          <Button variant="outline-success">read more</Button>
        </div>
        <div className="col-12 col-lg-8 p-0 m-0">
        <img src="images/trackter.jpg"className="img-fluid"></img>
        </div>
       </div>
      </div>

      {/*corporate section*/}
      <div className="contaier p-5"style={{backgroundColor:"darkblue"}}>
        <div className="row">
          <div className="col-12 col-md-4">
            <hr style={{borderTop:"3px solid white"}}/>
            <h3 style={{color:"white"}}>Sustainability</h3>
          </div>

           <div className="col-12 col-md-4">
            <hr style={{borderTop:"3px solid white"}}/>
            <h3 style={{color:"white"}}>Innovation</h3>
           </div>

            <div className="col-12 col-md-4"><hr style={{borderTop:"3px solid white"}}/>
            <h3 style={{color:"white"}}>Our Impact</h3></div>
        </div>
        <div className="row mt-5">
          <div className="col-12 col-lg-6 p-3">
            <h1 style={{color:"white",marginTop:"40px"}}>Our Impact </h1>
            <p style={{color:"white"}}>At Reliance, we are constantly aligning our ambitions with India’s dreams. We have generated employment and immense societal value, committed resources and ideas to a digital revolution, built world-class manufacturing assets that produce clean fuels and materials of the future, and created a consumer-focused, integrated retail ecosystem for India.</p>
             <p style={{color:"white"}}>We have also joined forces with the best in the world, to bring the best of the world to India. At Reliance, we are on a pursuit of self-reliant, sustainable growth and are stepping up to the challenge of taking on the future and making it India’s own.</p>
            <Button variant="outline-light">read more</Button>
          </div>
          <div className="col-12 col-lg-6 p-3">
            <img src="/images/solar.jpeg"className="img-fluid"style={{width:"700px"}}/>
          </div>
        </div>
      </div>

      {/*Announcements section */}
      <div className="conteiner-fluid p-5">
     <h1  style={{fontWeight:"700",fontSize:"40px"}}
         >
          Announcements</h1>
      </div>
      <div className="row p-0 m-0">
        <div className="col-12 col-md-4 p-5">
          <h3 className="mt-5">Reliance Consumer Products Acquires Tamil Nadu’s Heritage Nutrition Brand ‘UDHAIYAM’ Pdf opens in a new tab</h3>
        </div>
         <div className="col-12 col-md-8">
          <img src="images/dlogo.png"
             className="img-fluid shadow-lg"/>
         </div>

         {/*last section*/}
         <div className="container-fluid p-5 d-flex justify-content-center"
          >
            <img src="images/mukesh.jpg"className="img-fluid"/>
          </div>
      </div>
    </>
  )
}

export default page