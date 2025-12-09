1- What causes a React component to re-render? Explain with an example.

answer:
الكمبوننت بيعمل ري ريندر لما يحصل تغيير في الـ state بتاعته، او تغيير في الـ props اللي بتيجيله، او تغيير في الـ context اللي هو بيستخدمها.


2- What is “Lifting State Up” in React, and when should you use it?

answer:
هو اننا ننقل الـ state لكومبوننت اعلي عشان الكومبوننتس الابناء يقدروا يشاركوا نفس البيانات من خلال الـ props. بنستخدمه لما يكون في اكتر من كومبوننت محتاجين يعتمدوا على نفس المعلومات او لازم يفضلوا متزامنين.


3-  What is the purpose of useEffect in React, and what are the 3 main ways to use it?

answer:
بنستخدمه لما نعمل حاجة جانبية في الصفحة زي اننا نعمل فيتش ل api، اول طريقة لما نشيل ال dependency arr فا بيشتغل مع كل ريندر، تاني طريقة نسيب ال arr فاضية فا بيشتغل اول مرة بس او اول ريندر، تالت طريقة نحط قيم في ال arr وبيشتغل لما القيم دي تتغير