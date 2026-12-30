<x-mail::message>
# إعلان جديد يحتاج مراجعة

تم استلام إعلان جديد على الموقع.

**عنوان الإعلان:** {{ $ad->title }}

**رقم الإعلان:** {{ $ad->reference_number }}

**التصنيف:** {{ $ad->category?->name }}

**الموقع:** {{ $ad->place?->name }}

**السعر:** {{ $ad->price ?? 'Free / Not specified' }}

**اسم المعلن:** {{ $ad->name }}

**البريد الإلكتروني:** {{ $ad->email }}

**رقم الهاتف:** {{ $ad->phone }}

<x-mail::button :url="route('admin.show.ads')">
مراجعة الإعلان
</x-mail::button>

<x-mail::button :url="''">
Button Text
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
