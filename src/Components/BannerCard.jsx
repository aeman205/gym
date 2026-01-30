import React from 'react'

const BannerCard = (props) => {
  return (
   <div class="col-lg-4 col-md-6">
				<div class="card p-5 border-0 rounded-top border-bottom position-relative hover-style-1">
					<span class="number">{props.cardNumber}</span>
					<h3 class="mt-3">{props.cardHead}</h3>
					<p class="mt-3 mb-4">{props.cardDesc}</p>
					<a href="about.html" class="text-color text-uppercase font-size-13 letter-spacing font-weight-bold"><i class="ti-minus mr-2 "></i>more Details</a>
				</div>
			</div>
  )
}

export default BannerCard