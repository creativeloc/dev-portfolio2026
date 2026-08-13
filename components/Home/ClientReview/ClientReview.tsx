"use client"

import SectionHeading from "@/components/Helper/SectionHeading"
import { userReviewData } from "@/data"

import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css"
import ReviewCard from "./ReviewCard"

const ClientReview = () => {
  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1324 },
      items: 3,
      slidesToSlide: 1 // optional, default to 1.
    },
    tablet: {
      breakpoint: { max: 1324, min: 764 },
      items: 2,
      slidesToSlide: 1 // optional, default to 1.
    },
    mobile: {
      breakpoint: { max: 764, min: 0 },
      items: 1,
      slidesToSlide: 1 // optional, default to 1.
    }
  }

  return (
    <div className="py-30 bg-cyan-50 dark:bg-gray-900">
      <section id="testimonials" className="w-[80%] mx-auto">
        <SectionHeading
          title_1="Client"
          title_2="Reviews"
          description="Checkout Our Client Reviews"
        />
        <div className="mt-10">
          <Carousel
            responsive={responsive}
            infinite={true}
            autoPlay={true}
            autoPlaySpeed={5000}
            arrows={true}
          >
            {userReviewData.map((user) => {
              return (
                <div key={user.id}>
                  <ReviewCard user={user} />
                </div>
              )
            })}
          </Carousel>
        </div>
      </section>
    </div>
  )
}
export default ClientReview
