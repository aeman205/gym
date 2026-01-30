import Navbar from '../Components/Navbar'

import Footer from '../Components/Footer';

import BannerCard from '../Components/BannerCard';

import ServiceCard from '../Components/ServiceCard';

import Courses from '../Components/Courses';



function HomePage(){
	const BannerCardDetails = [
	
		{CardNumber: "01", CardHeading: "MODERN EQUIMENT", CardDesc: "Vestibulum sit amet blan augue, sit amet vehicula mi. Aliquam vitae varius."},
		{CardNumber: "02", CardHeading: "PROFFESIONAL TRAINER", CardDesc: "Vestibulum sit amet blan augue, sit amet vehicula mi. Aliquam vitae varius."},
		{CardNumber: "03", CardHeading: "HEALTHY DIET PlAN", CardDesc: "Vestibulum sit amet blan augue, sit amet vehicula mi. Aliquam vitae varius."}
	
];

	const Services = [
		{IconImage: "icofont-gym-alt-2 text-lg text-color", cardHead: "WEIGHT LIFTING", cardDes: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et, molestias."
		},
		{IconImage: "icofont-cycling-alt text-lg text-color", cardHead: "CYCLING", cardDes: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et, molestias."
		},
		{IconImage: "icofont-gym-alt-3 text-lg text-color", cardHead: "YOGA MEDIDATION", cardDes: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et, molestias."
		},
		{IconImage: "icofont-muscle text-lg text-color", cardHead: "Building body", cardDes: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et, molestias."
		},
		{IconImage: "icofont-dumbbell text-lg text-color", cardHead: "Fitness Track", cardDes: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et, molestias."
		},
		{IconImage: "icofont-gym text-lg text-color", cardHead: "Fitness", cardDes: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et, molestias."
		},

	]; 

	const CoursesData  = [
		{
			Image: "images/gallery/course-1.jpg", cardHead: "Build Body" , cardDes: "Mentor: Jimmy Karter"
		},
		{
			Image: "images/gallery/course-2.jpg", cardHead: "Build Body" , cardDes: "Mentor: Jimmy Karter"
		},
		{
			Image: "images/gallery/course-3.jpg", cardHead: "Build Body" , cardDes: "Mentor: Jimmy Karter"
		},
		{
			Image: "images/gallery/course-2.jpg", cardHead: "Build Body" , cardDes: "Mentor: Jimmy Karter"
		},
	];
    return(
        <>
        <Navbar/>


        <section class="slider">
	<div class="container">
		<div class="row">
			<div class="col-md-8">
				<span class="h6 d-inline-block mb-4 subhead text-uppercase">Gym fitness club</span>
				<h1 class="text-uppercase text-white mb-5">Step up your <span class="text-color">fitness Challange</span><br/>with us</h1>
			
				<a href="pricing.html" target="_blank" class="btn btn-main " >Join Us <i class="ti-angle-right ml-3"></i></a>
			</div>
		</div>
	</div>
</section>


		<section class="mt-80px">
	<div class="container">
		<div class="row ">
			
			{
				BannerCardDetails.map(
					(tempvar,key)=>{
						console.log(tempvar.CardDesc);
						return(
							<BannerCard cardNumber = {tempvar.CardNumber} cardHead = {tempvar.CardHeading} cardDesc= {tempvar.CardDesc}/>
						);
					}
				)
			}
			
		</div>
	</div>
</section>


<section class="section about">
	<div class="container">
		<div class="row align-items-center">
			<div class="col-lg-6">
				<img src="images/bg/bg-5.jpg" alt="" class="img-fluid rounded shadow w-100"/>
			</div>
			
			<div class="col-lg-6">
				<div class="pl-3 mt-5 mt-lg-0">
					<h2 class="mt-1 mb-3">We’ve skill in <br/>wide <span class="text-color">range of fitness</span> and Other body health facility. </h2>

					<p class="mb-4">Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis Theme natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Aliquam lorem ante, dapibus in.</p>

					<a href="#" class="btn btn-main">Learn More<i class="fa fa-angle-right ml-2"></i></a>
				</div>
			</div>
		</div>
	</div>
</section>


<section class="section cta">
	<div class="container">
		<div class="row justify-content-center">
			<div class="col-lg-8 col-md-12 col-sm-12">
				<div class="text-center">
					<span class="h6 letter-spacing text-white">Dscover your potential</span>
					<h2 class="text-lg mt-4 mb-5 text-white">
						Book your early seat to get <span class="text-color">summer 25% </span>dicsount
					</h2>

					<a href="pricing.html" class="btn btn-main text-white">Join Today</a>
				</div>
			</div>
		</div>
	</div>
</section>

<section class="section services ">
	<div class="container">
		<div class="row justify-content-center">
			<div class="col-lg-8 text-center">
				<div class="section-title">
					<div class="divider mb-3"></div>
					<h2>Our Services</h2>
					<p>We offer more than 35 group exercis, aerobic classes each week.</p>
				</div>
			</div>
		</div>

		<div class="row no-gutters">


			{
				Services.map(
					(tempVar, key)=> {
						return(
							<ServiceCard

							IcnImage = {tempVar.IconImage}
							cardHead = {tempVar.cardHead}
							cardDes = {tempVar.cardDes}
							/>
						);
						
					}
				)
			}
			

		
			
			
			
		
			
		
		
		</div>
	</div>
</section>

<section class="gallery">
	<div class="container">
		<div class="row justify-content-center">
			<div class="col-lg-8 text-center">
				<div class="section-title">
					<div class="divider mb-3"></div>
					<h2>Our gallery</h2>
					<p>We offer more than 35 group exercis, aerobic classes each week.</p>
				</div>
			</div>
		</div>
	</div>
	<div class="container-fluid p-0">
		<div class="row no-gutters portfolio-gallery">
			<div class="col-lg-3 col-md-6 col-sm-6">
				<a href="images/gallery/gallery-01.jpg" class="popup-gallery">
					<img src="images/gallery/gallery-01.jpg" alt="" class="img-fluid"/>
				</a>
			</div>
			<div class="col-lg-3 col-md-6 col-sm-6">
				<a href="images/gallery/gallery-02.jpg" class="popup-gallery">
					<img src="images/gallery/gallery-02.jpg" alt="" class="img-fluid"/>
				</a>
			</div>
			<div class="col-lg-3 col-md-6 col-sm-6">
				<a href="images/gallery/gallery-03.jpg" class="popup-gallery">
					<img src="images/gallery/gallery-03.jpg" alt="" class="img-fluid"/>
				</a>
			</div>
			<div class="col-lg-3 col-md-6 col-sm-6">
				<a href="images/gallery/gallery-04.jpg" class="popup-gallery">
					<img src="images/gallery/gallery-04.jpg" alt="" class="img-fluid"/>
				</a>
			</div>
			<div class="col-lg-3 col-md-6 col-sm-6">
				<a href="images/gallery/gallery-05.jpg" class="popup-gallery">
					<img src="images/gallery/gallery-05.jpg" alt="" class="img-fluid"/>
				</a>
			</div>
			<div class="col-lg-3 col-md-6 col-sm-6">
				<a href="images/gallery/gallery-06.jpg" class="popup-gallery">
					<img src="images/gallery/gallery-06.jpg" alt="" class="img-fluid"/>
				</a>
			</div>
			<div class="col-lg-3 col-md-6 col-sm-6">
				<a href="images/gallery/gallery-07.jpg" class="popup-gallery">
					<img src="images/gallery/gallery-07.jpg" alt="" class="img-fluid"/>
				</a>
			</div>
			<div class="col-lg-3 col-md-6 col-sm-6">
				<a href="images/gallery/gallery-08.jpg" class="popup-gallery">
					<img src="images/gallery/gallery-08.jpg" alt="" class="img-fluid"/>
				</a>
			</div>
		</div>
	</div>
</section>		





<section class="section course bg-gray">
	<div class="container">
		<div class="row justify-content-center">
			<div class="col-lg-8 text-center">
				<div class="section-title">
					<div class="divider mb-3"></div>
					<h2>Popular Courses</h2>
					<p>We offer more than 35 group exercis, aerobic classes each week.</p>
				</div>
			</div>
		</div>

		<div class="row">
			
		{
			CoursesData.map(
			(tempVar,key)=>{
				return(
					<Courses  
					Imge = {tempVar.Image}
					cardHead = {tempVar.cardHead}
					cardDes = {tempVar.cardDes}
					/>
				);
			}
				)
			}
		
			
			
			
			
			

		</div>
		<div class="row justify-content-center">
			<div class="col-lg-8">
				<div class="mt-5 text-center">
					<a href="course.html" class="btn btn-main">See all our Courses</a>
				</div>
			</div>
		</div>
	</div>
</section>


<Footer/>
        </>
    );
}

export default HomePage;