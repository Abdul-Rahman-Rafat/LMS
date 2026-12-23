const Numbers = () => {
  return (
    <div className="py-10 flex flex-col gap-10">
      <div className="text-center">
        <p className="text-4xl font-bold">Our Success</p>
        <p className="text-xl text-gray-500">
          We are proud to help thousands of learners achieve their goals through
          practical courses, expert instructors, and a learning experience
          designed for real-world success.
        </p>
      </div>
      <div className="flex gap-20 text-2xl text-center justify-center">
        <div>
          <span className="text-6xl text-[#907BFD]">11K+</span>
          <p>Students</p>
        </div>
        <div>
          <span className="text-6xl text-[#907BFD]">75%</span>
          <p>Success Rate</p>
        </div>
        <div>
          <span className="text-6xl text-[#907BFD]">26</span>
          <p>Expert Instructors</p>
        </div>
        <div>
          <span className="text-6xl text-[#907BFD]">13</span>
          <p>Years of Experience</p>
        </div>
      </div>
    </div>
  );
};

export default Numbers;
