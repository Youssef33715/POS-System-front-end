import { useState } from 'react'
import toast from 'react-hot-toast'
import {
  FiSettings, FiMonitor, FiPrinter, FiCloud, FiShield, FiBell,
  FiUploadCloud, FiSave, FiDownloadCloud, FiKey, FiLogOut, FiRefreshCw,
} from 'react-icons/fi'
import MainLayout from '../components/layout/MainLayout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Toggle from '../components/ui/Toggle'
import { Input, Select, Textarea } from '../components/ui/Input'
import { useLang } from '../context/LanguageContext'

const TABS = [
  { key: 'general', icon: FiSettings, ar: 'عام', en: 'General' },
  { key: 'system', icon: FiMonitor, ar: 'النظام', en: 'System' },
  { key: 'invoice', icon: FiPrinter, ar: 'الفواتير والطباعة', en: 'Invoices & Printing' },
  { key: 'backup', icon: FiCloud, ar: 'النسخ الاحتياطي', en: 'Backup' },
  { key: 'security', icon: FiShield, ar: 'الأمان', en: 'Security' },
  { key: 'notifications', icon: FiBell, ar: 'الإشعارات', en: 'Notifications' },
]

export default function Settings() {
  const { isRTL, lang, setLang, t } = useLang()
  const [tab, setTab] = useState('general')
  const [toggles, setToggles] = useState({
    posDefault: true, showCompleted: true, newOrderSound: true, autoPrint: false, kitchenMode: true,
    showLogo: true, showVat: true, showQr: false,
  })

  const set = (key) => (val) => setToggles((p) => ({ ...p, [key]: val }))
  const save = () => toast.success(isRTL ? 'تم حفظ الإعدادات' : 'Settings saved')

  return (
    <MainLayout title={isRTL ? 'الإعدادات' : 'Settings'} subtitle={isRTL ? 'إدارة إعدادات النظام والتفضيلات العامة' : 'Manage system settings & general preferences'}>
      <div className="space-y-5">
        <div className="flex gap-1.5 bg-bg-card border border-border rounded-lg p-1.5 overflow-x-auto">
          {TABS.map((tItem) => (
            <button
              key={tItem.key}
              onClick={() => setTab(tItem.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors shrink-0 ${
                tab === tItem.key ? 'bg-primary-600 text-white shadow-glow' : 'text-txt-secondary hover:bg-bg-hover'
              }`}
            >
              <tItem.icon size={15} />
              {isRTL ? tItem.ar : tItem.en}
            </button>
          ))}
        </div>

        {tab === 'general' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card>
              <h3 className="font-semibold font-display text-txt mb-4">{isRTL ? 'الإعدادات العامة' : 'General Settings'}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label={isRTL ? 'اسم المقهى' : 'Cafe Name'} defaultValue="Coffee House" />
                <Select label={isRTL ? 'العملة' : 'Currency'} defaultValue="egp">
                  <option value="egp">{isRTL ? 'ج.م الجنيه المصري' : 'EGP'}</option>
                  <option value="usd">USD</option>
                  <option value="sar">SAR</option>
                </Select>
                <Select label={isRTL ? 'اللغة' : 'Language'} value={lang} onChange={(e) => setLang(e.target.value)}>
                  <option value="ar">{isRTL ? 'العربية' : 'Arabic'}</option>
                  <option value="en">English</option>
                </Select>
                <Select label={isRTL ? 'المنطقة الزمنية' : 'Timezone'} defaultValue="cairo">
                  <option value="cairo">{isRTL ? 'القاهرة (UTC+02:00)' : 'Cairo (UTC+02:00)'}</option>
                </Select>
                <Select label={isRTL ? 'تنسيق التاريخ' : 'Date Format'} defaultValue="ymd">
                  <option value="ymd">YYYY-MM-DD</option>
                  <option value="dmy">DD-MM-YYYY</option>
                </Select>
                <Select label={isRTL ? 'تنسيق الوقت' : 'Time Format'} defaultValue="12">
                  <option value="12">{isRTL ? '12 ساعة' : '12-hour'}</option>
                  <option value="24">{isRTL ? '24 ساعة' : '24-hour'}</option>
                </Select>
              </div>
              <Button icon={FiSave} className="mt-4" onClick={save}>{isRTL ? 'حفظ التغييرات' : 'Save Changes'}</Button>
            </Card>

            <Card>
              <h3 className="font-semibold font-display text-txt mb-4">{isRTL ? 'إعدادات النظام' : 'System Settings'}</h3>
              <div className="space-y-3">
                {[
                  { key: 'posDefault', ar: 'تفعيل وضع نقطة البيع', en: 'Enable POS default mode', desc_ar: 'تشغيل نقطة البيع افتراضيًا عند تسجيل الدخول', desc_en: 'Open POS by default on login' },
                  { key: 'showCompleted', ar: 'إظهار الطلبات المكتملة', en: 'Show completed orders', desc_ar: 'عرض الطلبات المكتملة في قائمة الطلبات', desc_en: 'Show completed orders in the orders list' },
                  { key: 'newOrderSound', ar: 'تنبيه الطلبات الجديدة', en: 'New order alert', desc_ar: 'إصدار صوت عند استلام طلب جديد', desc_en: 'Play a sound when a new order is received' },
                  { key: 'autoPrint', ar: 'طباعة الفاتورة تلقائيًا', en: 'Auto-print invoice', desc_ar: 'طباعة الفاتورة تلقائيًا بعد إتمام الطلب', desc_en: 'Automatically print invoice after order completion' },
                  { key: 'kitchenMode', ar: 'تفعيل وضع المطبخ', en: 'Enable kitchen mode', desc_ar: 'عرض الطلبات على شاشة المطبخ تلقائيًا', desc_en: 'Auto-display orders on the kitchen screen' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between bg-bg-sidebar rounded-lg px-4 py-3">
                    <div className="min-w-0 pe-3">
                      <p className="text-sm text-txt">{isRTL ? item.ar : item.en}</p>
                      <p className="text-xs text-txt-muted mt-0.5">{isRTL ? item.desc_ar : item.desc_en}</p>
                    </div>
                    <Toggle checked={toggles[item.key]} onChange={set(item.key)} />
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold font-display text-txt mb-4">{isRTL ? 'النسخ الاحتياطي واستعادة البيانات' : 'Backup & Restore'}</h3>
              <p className="text-xs text-txt-muted">{isRTL ? 'آخر نسخة احتياطية' : 'Last backup'}</p>
              <p className="text-sm text-success font-medium mt-0.5">2026-07-16 11:30 AM</p>
              <p className="text-xs text-txt-muted mt-2">{isRTL ? 'حجم النسخة الاحتياطية' : 'Backup size'}: 24.8 MB</p>
              <div className="flex gap-3 mt-4">
                <Button variant="dark" icon={FiUploadCloud} size="sm">{isRTL ? 'إنشاء نسخة احتياطية الآن' : 'Backup Now'}</Button>
                <Button variant="outline" icon={FiDownloadCloud} size="sm">{isRTL ? 'استعادة البيانات' : 'Restore'}</Button>
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold font-display text-txt mb-4">{isRTL ? 'إعدادات الأمان' : 'Security'}</h3>
              <div className="space-y-1">
                {[
                  { icon: FiKey, ar: 'تغيير كلمة المرور', en: 'Change Password', desc_ar: 'قم بتغيير كلمة مرور حسابك', desc_en: 'Update your account password' },
                  { icon: FiLogOut, ar: 'تسجيل الخروج من جميع الأجهزة', en: 'Log Out All Devices', desc_ar: 'تسجيل الخروج من جميع الأجهزة النشطة', desc_en: 'Sign out from all active sessions' },
                  { icon: FiRefreshCw, ar: 'جلسات نشطة', en: 'Active Sessions', desc_ar: 'عرض الأجهزة والجلسات النشطة', desc_en: 'View devices and active sessions' },
                ].map((s) => (
                  <button key={s.en} className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-bg-hover transition-colors text-start">
                    <span className="h-9 w-9 rounded-lg bg-bg-hover flex items-center justify-center text-primary-400 shrink-0"><s.icon size={15} /></span>
                    <div className="min-w-0">
                      <p className="text-sm text-txt">{isRTL ? s.ar : s.en}</p>
                      <p className="text-xs text-txt-muted">{isRTL ? s.desc_ar : s.desc_en}</p>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        )}

        {tab === 'invoice' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card>
              <h3 className="font-semibold font-display text-txt mb-4">{isRTL ? 'إعدادات الفواتير والطباعة' : 'Receipt & Print Settings'}</h3>
              <div className="space-y-4">
                <Textarea label={isRTL ? 'رأس الفاتورة' : 'Receipt Header'} defaultValue="Coffee House POS" />
                <Textarea label={isRTL ? 'تذييل الفاتورة' : 'Receipt Footer'} defaultValue={isRTL ? 'شكرًا لزيارتكم، نتمنى لكم يومًا سعيدًا' : 'Thanks for visiting, have a great day!'} />
                <Select label={isRTL ? 'عرض الفاتورة' : 'Receipt Width'} defaultValue="80">
                  <option value="58">58mm</option>
                  <option value="80">80mm</option>
                </Select>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-center justify-between bg-bg-sidebar rounded-lg px-3 py-2.5"><span className="text-xs text-txt-secondary">{isRTL ? 'عرض الشعار' : 'Show Logo'}</span><Toggle checked={toggles.showLogo} onChange={set('showLogo')} /></div>
                  <div className="flex items-center justify-between bg-bg-sidebar rounded-lg px-3 py-2.5"><span className="text-xs text-txt-secondary">{isRTL ? 'عرض الضريبة' : 'Show VAT'}</span><Toggle checked={toggles.showVat} onChange={set('showVat')} /></div>
                  <div className="flex items-center justify-between bg-bg-sidebar rounded-lg px-3 py-2.5"><span className="text-xs text-txt-secondary">{isRTL ? 'عرض QR' : 'Show QR Code'}</span><Toggle checked={toggles.showQr} onChange={set('showQr')} /></div>
                </div>
              </div>
              <Button icon={FiSave} className="mt-4" onClick={save}>{t.common.save}</Button>
            </Card>
            <Card>
              <h3 className="font-semibold font-display text-txt mb-4">{isRTL ? 'إعدادات الطابعة' : 'Printer Settings'}</h3>
              <div className="space-y-4">
                <Select label={isRTL ? 'الطابعة الحرارية' : 'Thermal Printer'} defaultValue="epson">
                  <option value="epson">EPSON TM-T88VI</option>
                  <option value="star">Star TSP143</option>
                </Select>
                <Select label={isRTL ? 'طابعة المطبخ' : 'Kitchen Printer'} defaultValue="none">
                  <option value="none">{isRTL ? 'غير محدد' : 'Not set'}</option>
                  <option value="epson2">EPSON TM-T20</option>
                </Select>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm">{isRTL ? 'طباعة تجريبية' : 'Test Print'}</Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {(tab === 'system' || tab === 'backup' || tab === 'security' || tab === 'notifications') && (
          <Card className="flex flex-col items-center justify-center text-center py-16">
            <div className="h-16 w-16 rounded-2xl bg-bg-hover flex items-center justify-center text-3xl text-primary-400 mb-4">
              <FiSettings />
            </div>
            <h3 className="font-semibold text-txt font-display">{isRTL ? TABS.find((x) => x.key === tab).ar : TABS.find((x) => x.key === tab).en}</h3>
            <p className="text-sm text-txt-secondary mt-1.5 max-w-sm">{isRTL ? 'هذا القسم متاح ضمن نفس تصميم الإعدادات العامة أعلاه.' : 'This section follows the same design as General settings above.'}</p>
          </Card>
        )}
      </div>
    </MainLayout>
  )
}
