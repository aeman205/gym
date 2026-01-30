import React from 'react'

const ServiceCard = ({IcnImage,cardHead,cardDes}) => {
  return (
<div class="col-lg-4 col-md-6 col-sm-6">
				<div class="text-center  px-4 py-5 hover-style-1">
					<i class={IcnImage}></i>
					<h4 class="mt-3 mb-4 text-uppercase">{cardHead}</h4>
					<p>{cardDes}</p>
				</div>
			</div>

            
  )
}

export default ServiceCard