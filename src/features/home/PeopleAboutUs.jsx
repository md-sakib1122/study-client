import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const PeopleAboutUs = () => {
    const slides = [
        {
            img: "https://randomuser.me/api/portraits/men/21.jpg",
            name: "Md Sakib",
            des: "This platform is very useful for students like me. It helped me a lot to achieve my goal by providing comprehensive resources, interactive lessons, and a supportive community. The step-by-step guidance made complex topics much easier to understand, and I always felt motivated to keep learning."
        },
        {
            img: "https://randomuser.me/api/portraits/women/34.jpg",
            name: "Sara Ahmed",
            des: "Amazing experience! The courses are well structured and easy to follow, with plenty of real-world examples and hands-on projects. I appreciated the clear explanations and the opportunity to apply what I learned immediately. The platform exceeded my expectations in every way."
        },
        {
            img: "https://randomuser.me/api/portraits/men/45.jpg",
            name: "John Doe",
            des: "I learned so much in such a short time. Highly recommended! The instructors are knowledgeable and always ready to help. The curriculum is up-to-date with industry standards, and the interactive quizzes kept me engaged throughout my learning journey."
        },
        {
            img: "https://randomuser.me/api/portraits/women/56.jpg",
            name: "Emily Smith",
            des: "The instructors are very supportive and the community is great. Whenever I had questions, I received prompt and helpful responses. The collaborative environment made it easy to connect with other learners and share knowledge, which enhanced my overall experience."
        },
        {
            img: "https://randomuser.me/api/portraits/men/67.jpg",
            name: "Carlos Rivera",
            des: "A fantastic resource for anyone looking to improve their skills. The platform offers a wide variety of courses, each designed to build practical expertise. The learning paths are well thought out, and the feedback from instructors helped me grow quickly."
        },
        {
            img: "https://randomuser.me/api/portraits/women/78.jpg",
            name: "Priya Patel",
            des: "I love the interactive lessons and real-world projects. They made learning both fun and effective. The platform's user-friendly interface and detailed progress tracking kept me motivated, and I always looked forward to the next lesson."
        },
        {
            img: "https://randomuser.me/api/portraits/men/89.jpg",
            name: "Liam Chen",
            des: "The platform made learning fun and engaging for me. The gamified elements, such as badges and leaderboards, encouraged me to stay consistent. I also appreciated the regular updates and new content that kept the material fresh and relevant."
        },
        {
            img: "https://randomuser.me/api/portraits/women/12.jpg",
            name: "Fatima Noor",
            des: "Great content and excellent support from the team. Whenever I faced challenges, the support staff was quick to assist me. The detailed explanations and supplementary materials made even the toughest topics accessible and understandable."
        },
        {
            img: "https://randomuser.me/api/portraits/men/23.jpg",
            name: "Alex Kim",
            des: "I was able to land my first job thanks to these courses. The practical skills I gained were directly applicable in interviews and on the job. The career guidance and resume tips provided by the platform were invaluable in helping me take the next step in my career."
        },
        {
            img: "https://randomuser.me/api/portraits/women/34.jpg",
            name: "Sophia Lee",
            des: "The lessons are clear and concise. I highly recommend it to anyone who wants to learn efficiently. The platform's structured approach and regular assessments ensured that I retained what I learned and could apply it confidently."
        },
        {
            img: "https://randomuser.me/api/portraits/men/35.jpg",
            name: "David Brown",
            des: "A wonderful learning experience with lots of practical examples. The hands-on projects allowed me to build a strong portfolio, and the peer reviews provided valuable feedback. I feel much more confident in my abilities after completing these courses."
        }
    ];
    return (
        <section className=' bg-[#121212] py-20'>
             <h1 className=' text-4xl text-white text-center font-bold'>Our Students <span className=' text-[var(--primary-color)]'>Say</span></h1>
             <p className=' text-white text-center text-lg mt-4 mb-12 px-4'>Here are some of our graduates and students who explain what it's like to learn with us,  and why they chose the our  website </p>
            <div className='max-w-11/12 mx-auto'>
                <Swiper
                    modules={[Autoplay]}         // ✅ Include autoplay module
                    spaceBetween={12}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,  // 👈 Mobile
                        },
                        768: {
                            slidesPerView: 2,  // 👈 Medium screens (md)
                        },
                        1024: {
                            slidesPerView: 3,  // 👈 Large screens (lg and up)
                        },
                    }}
                    loop={true}                  // ✅ Enables infinite looping
                    autoplay={{
                        delay: 2000,               // ✅ Delay between slides in ms
                        disableOnInteraction: false, // Keeps autoplay running after interaction
                    }}

                >
                    {slides.map((slideContent, index) => (
                        <SwiperSlide key={slideContent}>
                            <div className=' h-[350px]  bg-[#202C45] box-border p-9 text-white'>
                                <div className=' flex justify-center'>
                                    <img className=' rounded-full h-24 w-24 border-4 border-white ' src={slideContent.img} alt="" />
                                </div>
                                <p className='  mt-6 line-clamp-3 text-center'>{slideContent.des}</p>
                                <div className=' flex mt-4 flex-col items-center'>
                                    <h1 className=' text-lg font-semibold'>{slideContent.name}</h1>
                                    <p className=' text-sm font-semibold'>student</p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default PeopleAboutUs;
