
function Blogs(){
    return(
   <div id="blogs" className=" w-full lg:h-[800px] md:h-[1100px] sm:h-[1300px] h-[1600px]">
          <div className="flex flex-col">
       <h1 className="text-center text-[18px] pt-28 font-bold text-green-800">Blogs</h1>
     <p className="text-5xl font-bold text-center mt-3 lg:p-0 md:p-0 sm:p-4 ">Our Blogs</p>
   </div> 

   
    <div className="w-full">
      <div className="flex flex-wrap gap-10 m-auto justify-center mt-10">
        <div className="">  
      <img
        className=" w-[330px] h-[300px] mx-auto object-cover"
        src="ntec.jpg"
        alt="Project" />
       <h1 className=" text-[18px] text-green-800 mt-2">July 03, 2025 Admin 3</h1>
       <p className="text-[20px] font-bold w-[340px]  mt-3 ">Why Lead Generation is Key for Business Growth</p>


    </div>

      <div className="">  
      <img
        className=" w-[330px] h-[300px] mx-auto object-cover "
        src="web-development-projects-desk-with-open-laptop-min.jpg"
        alt="Project" />
        <h1 className=" text-[18px] text-green-800 mt-2">July 03, 2025 Admin 3</h1>
       <p className="text-[20px] font-bold w-[340px]  mt-3 ">Why Lead Generation is Key for Business Growth</p>

    </div>
     
        <div className="">  
      <img
        className=" w-[330px] h-[300px] mx-auto"
        src="133941275-user-opening-laptop-showing-responsive-web-design-website.jpg"
        alt="Project" />
        <h1 className=" text-[18px] text-green-800 mt-2">July 03, 2025 Admin 3</h1>
       <p className="text-[20px] font-bold w-[340px]  mt-3 ">Why Lead Generation is Key for Business Growth</p>

    </div>
   

        </div>
        </div>
        </div>
    )
}
   
export default Blogs;