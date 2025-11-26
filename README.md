What are some differences between interfaces and types in TypeScript?

এই দুইটাই typescript a object stracture define করে।
তবে পার্থক্য হলো:
 interface শুধু object,array,function structure define করা যায়।
আর type এর মাধ্যমে premitive nonpremitive সব define করা যায়।
interface কে extend word দিয়ে extend করা যায়
আর type কে & দিয়ে extend করতে হয়


Explain the difference between any, unknown, and never types in TypeScript.
any: কোন type constraint নাই মানে সব value assign করা যায়।
unknown : কোন টাইপ নাই তবে ব্যাবহার করার সময় type check করতে হয়।
never: কখনো কোন value return করবে না।
