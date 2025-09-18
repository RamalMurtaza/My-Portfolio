
function Contact(){
    return(
          <div id="contact" className=" w-full  lg:h-[1400px] md:h-[1400px] sm:h-[2400px] h-[2500px]">
          <div className="flex flex-col">
       <h1 className="text-center text-[18px] pt-28 font-bold text-green-800">Contact Us</h1>
     <p className="text-5xl font-bold text-center mt-3 lg:p-0 md:p-0 sm:p-4 ">Have a Project?</p>
   </div>
   
    <div className=" w-full mt-24 h-[600px] flex lg:flex-row  gap-3 md:flex-row sm:flex-col flex-col">
    <div className="w-60"></div>
   <div className="lg:w-[750px] md:w-[750px] sm:w-[550px] w-[300px]  m-auto h-[500px] flex flex-col   rounded-md lg:p-0 md:p-3 sm:p-3  bg-green-50">
    <div className="flex lg:flex-row md:flex-row sm:flex-col flex-col gap-7 mx-auto  mt-16">
      <input className="lg:w-[290px] md:w-[290px] sm:w-[500px] w-[240px] border-2 border-lime-600 p-3  h-[50px]" type ="text" placeholder="Your Name" />
       <input className="lg:w-[290px] md:w-[290px] sm:w-[500px] w-[240px] border-2 border-lime-600 p-3  h-[50px]" type ="text" placeholder="Your Email" />
    </div>
     <input className="lg:w-[610px] md:w-[610px] sm:w-[500px] w-[240px] mx-auto mt-6 border-2 border-lime-600 p-3  h-[50px]" type ="text" placeholder="Your Email" />
      <textarea
        rows="5"
         placeholder="Message"
         className="lg:w-[610px] md:w-[610px] sm:w-[500px] w-[240px] border-2 border-lime-600 px-4 py-2 mt-6 mx-auto"></textarea>
       <button className="w-44 h-14 mt-5 lg:ml-[68px] md:ml-0 sm:ml-2 ml-7 rounded-lg text-white bg-lime-800">Send Message</button>

   </div>






   <div className="w-[450px]  p-2 m-auto mt-10">
<div className="flex flex-col gap-16 w-full ">
  <div className="flex gap-3 items-center">
    <div className="w-14 h-14 bg-lime-700 rounded-full flex items-center justify-center overflow-hidden">
      <img
        src="src/location_on_36dp_FFFFFF_FILL0_wght400_GRAD0_opsz40.png"
        className="w-7 h-7 "
        alt="Location Icon"
      />
    </div>
    <div className="flex  flex-col mt-2 ">
      <h1 className="font-bold ">Address:</h1>
      <p className="w-64">Arif Town, Street 4 ,House.2</p>
    </div>
  </div> 
   
   <div className="flex gap-3 items-center">
    <div className="w-14 h-14 bg-lime-700 rounded-full flex items-center justify-center overflow-hidden">
      <img
        src="src/phone_in_talk_37dp_FFFFFF_FILL0_wght500_GRAD0_opsz40.png"
        className="w-7 h-7 "
        alt="Location Icon"
      />
    </div>
    <div className="flex  flex-col mt-2 ">
      <h1 className="font-bold ">Phone:</h1>
      <p className="w-64">0301-3390859</p>
    </div>
  </div>
      
      <div className="flex gap-3 items-center">
    <div className="w-14 h-14 bg-lime-700 rounded-full flex items-center justify-center overflow-hidden">
      <img
        src="src/attach_email_37dp_FFFFFF_FILL0_wght500_GRAD0_opsz40.png"
        className="w-7 h-7 "
        alt="Location Icon"
      />
    </div>
    <div className="flex  flex-col mt-2 ">
      <h1 className="font-bold ">Email:</h1>
      <p className="w-64">ramalmurtaza@gmail.com</p>
    </div>
  </div>

       
       <div className="flex gap-3 items-center">
    <div className="w-14 h-14 bg-lime-700 rounded-full flex items-center justify-center overflow-hidden">
      <img
        src="src/globe_asia_37dp_FFFFFF_FILL0_wght500_GRAD0_opsz40.png"
        className="w-7 h-7 "
        alt="Location Icon"
      />
    </div>
    <div className="flex  flex-col mt-2 ">
      <h1 className="font-bold ">Website:</h1>
      <p className="w-64">Ramal.com</p>
    </div>
  </div>


</div>

</div>

   </div>
    

    <div className="w-full lg:h-[500px] md:h-[500px] sm:h-[1200px] h-[1200px] m-auto bg-lime-950 text-white  ">
       <div className=" flex lg:flex-row md:flex-row sm:flex-col flex-col justify-center gap-24 pt-16 pl-10 lg:mt-0 md:mt-0 sm:mt-[400px] mt-[400px]">
    <div>
      <h2 className="text-3xl font-semibold ">Links</h2>
      <ul className="flex flex-col mt-9 gap-7">
        <li><a href="#home" className="hover:text-lime-400 text-2xl">Home</a></li>
        <li><a href="#about" className="hover:text-lime-400 text-2xl">About</a></li>
        <li><a href="#projects" className="hover:text-lime-400 text-2xl">Projects</a></li>
        <li><a href="#contact" className="hover:text-lime-400 text-2xl">Contact</a></li>
      </ul>
    </div>

    <div>
      <h2 className="text-3xl font-semibold mb-3">Services</h2>
      <ul className="flex flex-col mt-9 text-2xl gap-7">
        <li>Web Development</li>
        <li>Web Design</li>
        <li>Icon Design</li>
        <li>SEO Optimization</li>
      </ul>
    </div>

    {/* Row 3 - Contact */}
    <div>
      <h2 className="text-3xl font-semibold mb-3">Contact</h2>
      <p className="mb-1 text-2xl">📧 ramalurtaza@gmail.com</p>
      <p className="text-[20px]"> Nashtar Chowk Arif Town <br /> street 4, SadikAbad</p>
    </div>
  </div>

  {/* Bottom bar */}
  <div className="mt-10 text-2xl pt-3 text-center  text-gray-400">
    © {new Date().getFullYear()} My Portfolio. All Rights Reserved.
  </div>



    </div>
 
    </div>
   







   
    )
}




export default Contact;