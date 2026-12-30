import React from 'react'
import FormInput from '../auth/FormInput'

const ProfileUpdateForm = ({formik}) => {
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 shadow-md transition-colors duration-300 w-full flex flex-col gap-5">
      <h3 className="text-xs uppercase tracking-widest text-neutral-400 font-medium mb-2 border-b border-neutral-100 dark:border-neutral-800/60 pb-3">
        Kişisel Kimlik Bilgileri
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        
        {/* 1. UserName Input (Locked explicitly to safe-guard unique index configurations) */}
        <FormInput
          label="Kullanıcı Adı (Değiştirilemez)"
          name="userName"
          placeholder="Kullanıcı Adı (Değiştirilemez)"
          formikProps={formik}
          required= {true}
          disabled={true}
        />


        {/* 2. First Name Input Field */}
        <FormInput
          label="Adınız"
          name="firstName"
          placeholder="Adınız"
          formikProps={formik}
          required= {true}
          disabled={formik?.isSubmitting}
        />


        {/* 3. Last Name Input Field */}
        <FormInput
          label="Soyadınız"
          name="lastName"
          placeholder="Soyadınız"
          formikProps={formik}
          required= {true}
          disabled={formik?.isSubmitting}
        />

        {/* 4. Email Address Input Field */}
        <FormInput
          label="E-Posta Adresiniz"
          name="email"
          type="email"
          placeholder="E-Posta Adresiniz"
          formikProps={formik}
          // required= {true}
          disabled={formik?.isSubmitting}
        />

        {/* 5. Phone Input Field */}
        <FormInput
          label="Telefon Numaranız"
          name="phone"
          type="tel"
          placeholder="Telefon Numaranız"
          formikProps={formik}
          // required= {true}
          disabled={formik?.isSubmitting}
        />


        {/* 6. Address Area Field */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label className="text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-medium">Açık Adres Tanımı</label>
          <textarea
            name="address"
            rows="3"
            value={formik?.values?.address}
            onChange={formik?.handleChange}
            onBlur={formik?.handleBlur}
            placeholder="Seyhan / Adana"
            className="input-premium bg-neutral-50 dark:bg-neutral-950/60 border-neutral-300 dark:border-neutral-800 text-neutral-800 dark:text-white font-light placeholder:text-neutral-400 focus:border-brand-gold resize-none w-full"
          />
          {formik?.touched?.address && formik?.errors?.address && (
            <div className="text-[11px] text-red-500 font-medium mt-0.5">{formik?.errors?.address}</div>
          )}
        </div>

      </div>
      
    </div>
  )
}

export default ProfileUpdateForm