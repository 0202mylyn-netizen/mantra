import React, { useState } from 'react'
import { AiOutlineClose, AiOutlineFileText } from 'react-icons/ai'

const RulesReg = () => {
    const [showTerms, setShowTerms] = useState(false);

    return (
        <>
            <div className='w-full flex justify-center py-6'>
                <button
                    onClick={() => setShowTerms(true)}
                    className='flex items-center gap-1.5 text-xs sm:text-sm text-amber-700 hover:text-amber-900 underline underline-offset-2 transition-colors'
                    style={{ fontFamily: "'Yatra One', serif" }}
                >
                    <AiOutlineFileText size={14} />
                    नियम तथा सर्तहरू
                </button>
            </div>

            {showTerms && (
                <div className='fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 sm:p-4'>
                    <div
                        style={{ fontFamily: "'Yatra One', serif" }}
                        className='bg-white/95 backdrop-blur-md sm:rounded-2xl border border-amber-100/60 shadow-2xl
                                   w-full h-[100dvh] sm:h-[85vh] sm:max-w-2xl sm:max-h-[700px]
                                   flex flex-col relative overflow-hidden'
                    >
                        <button
                            onClick={() => setShowTerms(false)}
                            className='absolute top-3 right-3 sm:top-4 sm:right-4 text-amber-800 hover:text-red-600
                                       active:scale-90 transition-all p-2.5 z-10 bg-white/60 rounded-full'
                        >
                            <AiOutlineClose size={20} />
                        </button>

                        <div className='flex items-center gap-2 border-b border-amber-200/40 px-4 sm:px-5 pt-5 pb-3 sm:pb-4 flex-shrink-0'>
                            <AiOutlineFileText className='text-amber-700' size={20} />
                            <h2 className='text-base sm:text-lg font-bold text-amber-900 tracking-wide pr-8'>
                                नियम तथा सर्तहरू
                            </h2>
                        </div>

                        <div className='flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-4 text-sm text-amber-950 leading-relaxed'>
                            <section>
                                <h3 className='font-bold text-amber-900 mb-1'>१. परिचय</h3>
                                <p>यो मन्त्र वेब एप प्रयोग गर्नुअघि कृपया यी नियम तथा सर्तहरू ध्यानपूर्वक पढ्नुहोस्।</p>
                                <p>मंत्र बाचन गर्न,प्रस्तुत भगवान बटनमा दाब्नु होला र त्यहा आउने मंत्रहरु मध्य एउटा रोजेर सो मंत्रलाई १०८ पटक बाचन वा जप गर्नु सक्नु हुनेछ| लामो मंत्रहरुलाई बिस्तारै बाचन गर्न पऊज् बटन् दाब्नुहोला|</p>
                                <p>साइन अप गरेका अथवा खाता खोलेका भक्तजनहरुको मात्र जप गरिएको मंत्रहरुको गन्ती देखाईने छ|</p>
                                <p>प्रत्यक मंत्र १०८ पटक सम्म मात्र चल्ने छ|</p>
                                <p>खाता खोलेर १०८ पटक जप गरेपछि मात्र मंत्रको अभिलेख सुरक्षित हुनेछ|</p>
                                <p>परम्परागत रूपमा गुरु-दीक्षा बिना मंत्र जप्नु उचित नमानिएको मान्यताले कुनै देव अथवा देविको मंत्रहरु दिएको छैन।</p>
                            </section>

                            <section>
                                <h3 className='font-bold text-amber-900 mb-1'>२. प्रयोगकर्ताको दायित्व</h3>
                                <p className='mb-1'><strong>सटीक जानकारी:</strong> यदि एपमा खाता बनाउनु पर्ने भएमा, सही र वास्तविक विवरण मात्र दिनुपर्नेछ।</p>
                                <p className='mb-1'><strong>उचित प्रयोग:</strong> यो एप धार्मिक, आध्यात्मिक र आत्मिक शान्तिको उद्देश्यका लागि हो। यसको दुरुपयोग गर्न पाइनेछैन।</p>
                                <p><strong>प्रतिबन्धित गतिविधिहरू:</strong> एप्को प्रणालीलाई हानी पुर्‍याउने, ह्याक गर्ने, वा अन्य प्रयोगकर्ताहरूको अनुभवमा बाधा पुर्‍याउने कुनै पनि कार्य गर्न पाइनेछैन।</p>
                            </section>

                            <section>
                                <h3 className='font-bold text-amber-900 mb-1'>३. बौद्धिक सम्पत्ति</h3>
                                <p className='mb-1'>यस एपमा भएका मन्त्रहरू यसै एपको स्वामित्वमा वा अनुमति अन्तर्गत छन्।</p>
                            </section>

                            <section>
                                <h3 className='font-bold text-amber-900 mb-1'>४. गोपनीयता नीति</h3>
                                <p className='mb-1'>तपाईंको व्यक्तिगत डेटा र गोपनीयतालाई हामी सुरक्षित राख्नेछौं।</p>
                            </section>

                            <section>
                                <h3 className='font-bold text-amber-900 mb-1'>५. उत्तरदायित्वको सीमा</h3>
                                <p className='mb-1'>यो एप आध्यात्मिक अभ्यास र ध्यानका लागि सहयोग पुर्‍याउन तयार पारिएको हो।</p>
                                <p>यस एपमा देखिएका मंत्रहरु तथा जानकारीहरूको प्रयोगबाट हुने व्यक्तिगत अनुभव वा परिणामका लागि प्रयोगकर्ता स्वयं जिम्मेवार हुनेछन्। एप विकासकर्ताहरू प्रत्यक्ष वा अप्रत्यक्ष रूपमा कुनै पनि हानिको लागि उत्तरदायी हुनेछैनन्।</p>
                            </section>

                            <section>
                                <h3 className='font-bold text-amber-900 mb-1'>६. नियमहरूमा परिवर्तन</h3>
                                <p>हामीले जुनसुकै बेला यी नियम तथा सर्तहरूमा संशोधन गर्न सक्नेछौं। नियमहरू परिवर्तन भएपछि एपमार्फत वा वेबसाइटमा सूचनामार्फत जानकारी गराइनेछ।</p>
                            </section>

                            <section>
                                <h3 className='font-bold text-amber-900 mb-1'>७. सम्पर्क</h3>
                                <p className='mb-1'>यदि यी नियमहरूप्रति कुनै जिज्ञासा वा सुझाव भएमा, कृपया हामीलाई सम्पर्क गर्नुहोस्:</p>
                                <p className='text-orange-700 font-medium'>इमेल: milbirrand@gmail.com</p>
                            </section>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default RulesReg