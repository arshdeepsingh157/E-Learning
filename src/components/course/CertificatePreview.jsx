import { forwardRef } from 'react'

const CertificatePreview = forwardRef(({ userName, courseName, issuedAt }, ref) => {
  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl border-8 border-brand-100 bg-gradient-to-br from-white via-[#f8fffd] to-[#eefcf9] p-10 text-center shadow-2xl"
      style={{ minHeight: 520 }}
    >
      <div className="absolute left-6 top-6 h-28 w-28 rounded-full border border-brand-200 bg-brand-50/60" />
      <div className="absolute bottom-6 right-6 h-28 w-28 rounded-full border border-accent-200 bg-accent-50/60" />

      <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-700">
        Certificate of Completion
      </p>
      <h2 className="mt-7 font-display text-5xl font-extrabold text-slate-800">
        E-Learn Hub
      </h2>
      <p className="mt-6 text-sm text-slate-600">This certifies that</p>
      <p className="mt-2 text-4xl font-bold text-slate-900">{userName}</p>
      <p className="mt-6 text-sm text-slate-600">has successfully completed</p>
      <p className="mt-2 text-2xl font-bold text-brand-700">{courseName}</p>

      <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-6 text-left">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Issued On</p>
          <p className="mt-2 text-lg font-semibold text-slate-800">{new Date(issuedAt).toLocaleDateString()}</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Credential Type</p>
          <p className="mt-2 text-lg font-semibold text-slate-800">Frontend Assessment</p>
        </div>
      </div>

      <div className="mx-auto mt-10 h-px max-w-2xl bg-slate-300" />
      <p className="mt-5 text-xs font-semibold text-slate-500">Verified by E-Learn Hub Learning System</p>
    </div>
  )
})

CertificatePreview.displayName = 'CertificatePreview'

export default CertificatePreview
