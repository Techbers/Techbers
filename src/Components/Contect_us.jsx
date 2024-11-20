import { useState, useEffect } from 'react';
import emailjs from 'emailjs-com';
const Contect_us = () => {
    const [data, setData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [formSubmitted, setFormSubmitted] = useState(false); // Track if form has been submitted

    const Handlechaging = (event) => {
        const { name, value } = event.target;
        setData({ ...data, [name]: value });
    };

    const [showSuccessAlert, setShowSuccessAlert] = useState(false);
    const [showAlert, setShowAlert] = useState(false);

    const [showAlert2, setShowAlert2] = useState(true);

    const clickclose2 = () => {
        setShowAlert2(false);
    };

    const clickclose = () => {
        setShowAlert(false);
    };

    const HandleSubmit = (event) => {
        event.preventDefault();

        // Check if name, email, and message are not empty
        if (data.name && data.email && data.message) {
            setFormSubmitted(true);
            setShowSuccessAlert(true);
            emailjs.send("service_qgme187", "template_rvou4rc", {
                from_name: data.name,
                from_email: data.email,
                to_name: "TechBers",
                to_email: "techbers170@gmail.com",
                message: data.message,
            }, "9_GtpFVdH7N156TS1")
                .then(() => {
                    setShowSuccessAlert(false);
                    setShowAlert2(true);
                    setData({
                        name: "",
                        email: "",
                        message: "",
                    });
                    // Uncheck the privacy policy checkbox
                    document.getElementById('form-field-privacy_policy').checked = false;
                })
                .catch((error) => {
                    console.error("Error sending email:", error);
                    setShowAlert(true);
                });
        } else {
            setShowAlert(true);
        }
    };

    const [lineHeight, setLineHeight] = useState('70px');

    useEffect(() => {
        function updateLineHeight() {
            if (window.innerWidth <= 700) {
                setLineHeight('40px');
            } else {
                setLineHeight('70px');
            }
        }

        updateLineHeight();

        window.addEventListener('resize', updateLineHeight);

        return () => {
            window.removeEventListener('resize', updateLineHeight);
        };
    }, []); // Empty dependency array ensures the effect runs only on mount



    return (
        <section className='py-10 bg-techcolor ' id='Contactus'>

            {/* Alerts Error */}
            <div className=''>
                {showAlert && !formSubmitted && (
                    <div className='relative flex items-center justify-center mx-4 md14:mx-0'>

                        <div className='bg-white md14:min-w-[30%] md6:max-w-[80%] z-[1000]  absolute top-[300px]  rounded-xl shadow-2xl  px-10 pt-8 pb-4'>
                            <h3 className='text-xl font-semibold text-center'>Something is wrong with your Contact!</h3>
                            <p className='pt-6 pb-4 font-semibold text-center'>Please Re-check your Contact Info</p>
                            <span className='flex items-center justify-center pt-5 pb-3 text-7xl'>
                                🤔
                            </span>
                            <span className='absolute cursor-pointer -top-2 -right-1' onClick={clickclose}>
                                <i className="text-2xl transition-all duration-300 ease-in-out fa-solid fa-circle-xmark hover:text-red-500"></i>
                            </span>
                        </div>

                    </div>
                )}
            </div>

            {/* Alerts congratulations */}
            <div className=''>
                {showAlert2 && formSubmitted && (
                    <div className='relative flex items-center justify-center mx-4 md14:mx-0'>
                        <div className='bg-white md14:min-w-[40%] md6:max-w-[80%]  z-[1000]  absolute top-[300px]  rounded-xl shadow-2xl  px-10 py-10'>
                            <h3 className='text-xl font-semibold text-center'>Thank you sincerely for your message!</h3>
                            <p className='pt-6 pb-4 font-semibold leading-relaxed text-center'>We appreciate your message and will respond shortly. <br /> Thank you for reaching out to us.</p>
                            <span className='flex items-center justify-center pt-5 pb-3 text-7xl'>
                                😀
                            </span>
                            <span className='absolute cursor-pointer -top-2 -right-1' onClick={clickclose2}>
                                <i className="text-2xl transition-all duration-300 ease-in-out fa-solid fa-circle-xmark hover:text-red-500"></i>
                            </span>
                        </div>
                    </div>
                )}
            </div>

            <div className={`bg-secondarycolor md4:mx-4 md16:px-0 px-3 mx-2 rounded-2xl text-white`}>
                <div className='flex justify-center py-4 md8:py-8'>
                    <div className='md5:px-7 px-3 py-8 rounded bg-servicecolor md10:min-w-[67%]  min-w-full'>
                        <h2 className="md3:text-4xl md4:text-3xl text-2xl md4:text-start text-center font-semibold md10:w-[700px]" style={{ lineHeight }}>
                            Lets Talk and Build Something together
                        </h2>

                        {/* {showSuccessAlert &&     <SuccessAlert message="Your information has been successfully submitted!" />} */}


                        <form action="" className='flex flex-col gap-10 mt-4 ' onSubmit={HandleSubmit}>

                            <div className='items-center justify-between hidden gap-8 -ml-1 md5:flex'>
                                <div className='min-w-[47%]'>
                                    <label htmlFor="Name">
                                        <input type="text" className='border-b-[1px] w-full bg-transparent text-sm border-[#f7f7fe] outline-none pb-2 px-1'
                                            id='Name'
                                            name='name'
                                            value={data.name}
                                            onChange={Handlechaging}
                                            placeholder='Name'
                                        />
                                    </label>
                                </div>
                                <div className='min-w-[47%]'>
                                    <label htmlFor="Email">
                                        <input
                                            type="email"
                                            className='border-b-[1px] relative -top-[1px] bg-transparent border-[#f7f7fe] outline-none pb-2 px-1 w-full my-10'
                                            id='Email'
                                            name='email'
                                            placeholder='Email'
                                            value={data.email}
                                            onChange={Handlechaging}
                                        />
                                    </label>
                                </div>
                            </div>

                            <div className='block md5:hidden'>
                                <label htmlFor="Name">
                                    <input type="text" className='border-b-[1px] w-full bg-transparent text-sm border-[#f7f7fe] outline-none pb-2 px-1'
                                        id='Name'
                                        name='name'
                                        value={data.name}
                                        onChange={Handlechaging}
                                        placeholder='Name'
                                    />
                                </label>
                            </div>

                            <div className='block md5:hidden'>
                                <label htmlFor="Email">
                                    <input
                                        type="email"
                                        className='border-b-[1px] bg-transparent border-[#f7f7fe] outline-none pb-2 px-1 w-full my-10'
                                        id='Email'
                                        name='email'
                                        placeholder='Email'
                                        value={data.email}
                                        onChange={Handlechaging}
                                    />
                                </label>
                            </div>

                            <div>
                                <label htmlFor="">
                                    <textarea name="message" id="" rows="1" className='border-b-[1px] bg-transparent border-[#f7f7fe] w-full outline-none' placeholder='About Your project'

                                        value={data.message}
                                        onChange={Handlechaging}
                                    ></textarea>
                                </label>
                            </div>



                            <div className="flex items-center">
                                <input type="checkbox" name="form_fields[privacy_policy]" id="form-field-privacy_policy" className="elementor-field elementor-size-sm elementor-acceptance-field cursor-pointer" required="required" aria-required="true" data-gtm-form-interact-field-id="0" />
                                <label htmlFor="form-field-privacy_policy" className='mx-3'>
                                    <p className='text-xs md15:text-sm cursor-pointer'>By sending this for I confirm that I have read and accept the privacy policy</p>
                                </label>
                            </div>

                            <div className='flex items-center justify-center mt-14 group transition-all duration-300 ease-in-out'>
                                <button className='flex items-center gap-2 px-3 py-2 rounded button bg-servicecolor' type='submit'>
                                    Submit
                                    <i className="fa-solid fa-paper-plane text-lg group-hover:text-[#f5c2f7de]"></i>


                                    {showSuccessAlert && <div role="status" id='loading'>
                                        <svg aria-hidden="true" className="w-6 h-7 text-gray-400 animate-spin  fill-[#163653]" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                            <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                                        </svg>
                                        <span className="sr-only">Loading...</span>
                                    </div>
                                    }
                                </button>
                            </div>

                        </form>
                    </div>
                    {/* image */}
                    <div className='hidden mainbox md10:block'>
                        <div className='imagebox' style={{ position: 'relative' }}>
                            <img src="./download.jpg" className='h-[600px] w-[450px]' alt="" />
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};
// const SuccessAlert = ({ message }) => {
//     return (
//       <div className="relative px-4 py-3 text-green-700 bg-green-100 border border-green-400 rounded" role="alert">
//         <strong className="font-bold">Success!</strong>
//         <span className="block sm:inline">{message}</span>
//         <span className="absolute top-0 bottom-0 right-0 px-4 py-3">
//           <svg className="w-6 h-6 text-green-500 fill-current" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
//             <title>Close</title>
//             <path fill-rule="evenodd" d="M14.348 14.849a1 1 0 0 1-1.414 1.414l-3.535-3.536-3.536 3.536a1 1 0 1 1-1.414-1.414l3.536-3.535-3.536-3.536a1 1 0 1 1 1.414-1.414l3.536 3.536 3.535-3.536a1 1 0 0 1 1.414 1.414l-3.536 3.536 3.536 3.535z" clip-rule="evenodd"/>
//           </svg>
//         </span>
//       </div>
//     );
//   };


export default Contect_us;
