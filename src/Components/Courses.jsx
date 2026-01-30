import React from 'react'

const Courses = (props) => {
  return (
   <div class="col-lg-3 col-md-6">
				<div class="card border-0 rounded-0 p-0 mb-5 mb-lg-0 shadow-sm">
					<img src={props.Imge} alt="" class="img-fluid"/>

					<div class="card-body">
						<a href="course-single.html"><h4 class="font-secondary mb-0">{props.cardHead}</h4></a>
						<p class=" mb-2">{props.cardDes}</p>
					</div>
				</div>
			</div>
  )
}

export default Courses