/* NEXUS demo knowledge base: sample company documents, Arabic and English. */
const DOCS = [
 {id:'d1',
  en:{title:'Shipping and delivery',tag:'Shipping',body:`Orders placed before 2pm on a working day are handed to the courier the same day. Cairo and Giza arrive in 1 to 2 working days. Other governorates arrive in 2 to 4 working days. Delivery costs 60 EGP and is free on orders above 1,500 EGP. We do not deliver on Fridays. If the courier cannot reach you twice, the order returns to the warehouse and we refund it in full, minus the delivery fee.`},
  ar:{title:'الشحن والتوصيل',tag:'الشحن',body:`الأوردرات اللي بتتعمل قبل الساعة ٢ الضهر في يوم عمل بتتسلّم للشحن في نفس اليوم. القاهرة والجيزة بتوصل في يوم لاتنين عمل. باقي المحافظات بتوصل في ٢ لـ ٤ أيام عمل. التوصيل بـ ٦٠ جنيه ومجاني على الأوردرات اللي فوق ١٥٠٠ جنيه. مش بنوصّل يوم الجمعة. لو الشحن ماعرفش يوصل ليك مرتين، الأوردر بيرجع للمخزن وبنرجّع المبلغ كامل ما عدا رسوم التوصيل.`}},
 {id:'d2',
  en:{title:'Returns and exchanges',tag:'Returns',body:`You can return any unopened item within 14 days of delivery for a full refund. Opened items can be exchanged within 7 days if there is a manufacturing fault. The original invoice is required. Refunds go back to the same payment method within 5 working days of the item reaching our warehouse. Personalised and clearance items cannot be returned.`},
  ar:{title:'الاسترجاع والاستبدال',tag:'الاسترجاع',body:`تقدر ترجّع أي صنف مقفول في خلال ١٤ يوم من الاستلام وتاخد المبلغ كامل. الأصناف المفتوحة بتتبدّل في خلال ٧ أيام لو فيها عيب صناعة. الفاتورة الأصلية مطلوبة. المبلغ بيرجع على نفس وسيلة الدفع في خلال ٥ أيام عمل من وصول الصنف للمخزن. الأصناف المخصصة واللي عليها خصم تصفية مابترجعش.`}},
 {id:'d3',
  en:{title:'Warranty',tag:'Warranty',body:`Every electronic item carries a 12-month warranty from the invoice date, covering manufacturing faults only. The warranty does not cover water damage, drops, or repairs attempted outside our service centre. Warranty claims need the invoice and the serial number. Repairs take 7 to 10 working days.`},
  ar:{title:'الضمان',tag:'الضمان',body:`كل جهاز إلكتروني عليه ضمان ١٢ شهر من تاريخ الفاتورة، وبيغطي عيوب الصناعة بس. الضمان مابيغطيش تلف المياه أو السقوط أو الإصلاح برة مركز الصيانة بتاعنا. المطالبة بالضمان محتاجة الفاتورة والرقم التسلسلي. الإصلاح بياخد ٧ لـ ١٠ أيام عمل.`}},
 {id:'d4',
  en:{title:'Payment methods',tag:'Payments',body:`We accept cash on delivery, Visa and Mastercard, InstaPay, and Vodafone Cash. Card payments are authorised immediately. Cash on delivery has a 25 EGP handling fee. We do not store card numbers. Instalments are available through our bank partner on orders above 3,000 EGP, with a 6 or 12 month plan.`},
  ar:{title:'طرق الدفع',tag:'الدفع',body:`بنقبل الدفع عند الاستلام، وفيزا وماستركارد، وإنستاباي، وفودافون كاش. الدفع بالكارت بيتأكد على طول. الدفع عند الاستلام عليه رسوم ٢٥ جنيه. مش بنخزّن أرقام الكروت. التقسيط متاح عن طريق بنك شريكنا على الأوردرات اللي فوق ٣٠٠٠ جنيه، بخطة ٦ أو ١٢ شهر.`}},
 {id:'d5',
  en:{title:'Order tracking',tag:'Orders',body:`Once an order ships you receive a tracking number by SMS. You can track it from the order page in your account. If the tracking page shows no movement for 48 hours, contact support with the order number and we will open a case with the courier. Orders that have not shipped can be cancelled from the order page at no cost.`},
  ar:{title:'تتبع الأوردر',tag:'الأوردرات',body:`أول ما الأوردر يتشحن بيوصلك رقم تتبع على رسالة SMS. تقدر تتابعه من صفحة الأوردر في حسابك. لو صفحة التتبع مافيهاش أي حركة لمدة ٤٨ ساعة، كلّم الدعم برقم الأوردر وهنفتح شكوى مع الشحن. الأوردرات اللي ماتشحنتش تقدر تلغيها من صفحة الأوردر من غير أي رسوم.`}},
 {id:'d6',
  en:{title:'Opening hours and contact',tag:'Support',body:`Support answers on WhatsApp and phone from 9am to 6pm, Saturday to Thursday. Friday is closed. Email is answered within one working day. The showroom in Nasr City is open 10am to 9pm every day except Friday.`},
  ar:{title:'مواعيد العمل والتواصل',tag:'الدعم',body:`الدعم بيرد على واتساب والتليفون من ٩ الصبح لـ ٦ المغرب، من السبت للخميس. الجمعة إجازة. الإيميل بيترد عليه في خلال يوم عمل. المعرض في مدينة نصر مفتوح من ١٠ الصبح لـ ٩ بالليل كل يوم ما عدا الجمعة.`}},
 {id:'d7',
  en:{title:'Wholesale and bulk orders',tag:'Wholesale',body:`Bulk orders above 20 units are handled by the wholesale team and need a written quote. Wholesale pricing starts at 15% below retail and is quoted per order. Wholesale orders are prepaid and are not covered by the standard 14-day return policy; faults are replaced within 30 days.`},
  ar:{title:'الجملة والأوردرات الكبيرة',tag:'الجملة',body:`الأوردرات اللي فوق ٢٠ قطعة بيتولاها فريق الجملة ومحتاجة عرض سعر مكتوب. سعر الجملة بيبدأ أقل من التجزئة بـ ١٥٪ وبيتحدد لكل أوردر. أوردرات الجملة بتتدفع مقدمًا ومش مشمولة بسياسة الاسترجاع ١٤ يوم؛ العيوب بتتبدّل في خلال ٣٠ يوم.`}}
];
const SUGGESTED = {
 en:['How much is delivery to Alexandria?','Can I return an opened item?','Do you accept InstaPay?','My tracking has not moved for three days','Do you deliver on Friday?','Can I pay in instalments?'],
 ar:['التوصيل للإسكندرية بكام؟','أقدر أرجّع صنف مفتوح؟','بتقبلوا إنستاباي؟','التتبع مافيهوش حركة من تلات أيام','بتوصّلوا يوم الجمعة؟','أقدر أقسّط؟']
};
