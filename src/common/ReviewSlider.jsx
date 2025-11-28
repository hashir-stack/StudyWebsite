import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import { Autoplay, FreeMode, Navigation, Pagination } from "swiper/modules";

const Reviews = [
  {
    userFirstName: "Aarav",
    userLastName: "Sharma",
    courseName: "React Fundamentals",
    review: "The React course was very detailed and beginner-friendly."
  },
  {
    userFirstName: "Priya",
    userLastName: "Verma",
    courseName: "Node.js Masterclass",
    review: "Loved the hands-on projects in the Node.js course."
  },
  {
    userFirstName: "Rohan",
    userLastName: "Mehta",
    courseName: "Advanced JavaScript",
    review: "The instructor explained complex topics in a simple way."
  },
  {
    userFirstName: "Sneha",
    userLastName: "Patel",
    courseName: "MongoDB Essentials",
    review: "Great course on MongoDB, helped me understand database design."
  },
  {
    userFirstName: "Kabir",
    userLastName: "Singh",
    courseName: "Full-Stack Development Bootcamp",
    review: "The full-stack course gave me confidence to build real apps."
  },
  {
    userFirstName: "Ananya",
    userLastName: "Gupta",
    courseName: "Tailwind CSS for Developers",
    review: "Tailwind CSS lessons were clear and practical."
  },
  {
    userFirstName: "Vikram",
    userLastName: "Rao",
    courseName: "E-Commerce Checkout Flow",
    review: "Checkout flow implementation was explained step by step."
  },
  {
    userFirstName: "Ishita",
    userLastName: "Kapoor",
    courseName: "SEO Optimization Strategies",
    review: "SEO optimization module was very insightful."
  },
  {
    userFirstName: "Dev",
    userLastName: "Nair",
    courseName: "Cloud Deployment with Railway",
    review: "The deployment section on Railway was extremely helpful."
  },
  {
    userFirstName: "Meera",
    userLastName: "Joshi",
    courseName: "Backend Debugging in Express",
    review: "I appreciated the debugging examples in the backend course."
  }
];

const ReviewSlider = () => {

  return (
    <div className="text-white">
      <div className="h-auto w-full max-w-screen mx-auto">
        <Swiper
           style={{ height: "200px",width:"1100px" }}  
          slidesPerView={3}
          loop={true}
          spaceBetween={10}
          pagination={true}
          modules={[Autoplay, Pagination]}
          className="mySwiper"
          autoplay={{
            delay: 10000,
            disableOnInteraction: false,
          }}
          navigation={true}
          breakpoints={{
            1024: { slidesPerView: 3 },
          }}
        >
          {Reviews.map((review, i) => (
            <SwiperSlide key={i} className="bg-richblack-800 p-1 rounded-3xl  text-center ">
              <img
                src={`https://api.dicebear.com/5.x/initials/svg?seed=${review?.userFirstName} ${review?.userLastName}`
                }
                alt="Profile Pic"
                className="h-14 w-14 object-cover rounded-full mx-auto"
              />
              <p className="mb-1">
                {review?.userFirstName} {review?.userLastName}
              </p>
              <p className="text-gray-300 bg-gray-800 font-bold"><span className="text-yellow-50 font-sans">Course :</span> {review?.courseName}</p>
              <p className="py-2">{review?.review}</p>
              <p className=" mb-5">⭐⭐⭐⭐⭐</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ReviewSlider;
