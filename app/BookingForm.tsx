"use client";

import { FormEvent, useMemo, useRef, useState } from "react";

function getTodayValue() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
}

export function BookingForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");
  const minDate = useMemo(() => getTodayValue(), []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const owner = data.get("owner") || "家长";
    const petType = data.get("petType") || "宠物";
    const time = data.get("time") || "所选时间";

    setStatus(`${owner}，${petType}的${time}预约已记录，我们会尽快确认。`);
    formRef.current?.reset();
  }

  return (
    <form ref={formRef} className="rounded-lg bg-white p-[clamp(20px,4vw,34px)] shadow-soft" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="form-field">
          家长称呼
          <input className="form-control" name="owner" type="text" placeholder="例如：小林" required />
        </label>
        <label className="form-field">
          联系电话
          <input className="form-control" name="phone" type="tel" placeholder="手机号码" required />
        </label>
        <label className="form-field">
          宠物类型
          <select className="form-control" name="petType" required defaultValue="">
            <option value="">请选择</option>
            <option>狗狗</option>
            <option>猫咪</option>
          </select>
        </label>
        <label className="form-field">
          预约套餐
          <select className="form-control" name="package" required defaultValue="">
            <option value="">请选择</option>
            <option>轻享洗护</option>
            <option>精致洗护</option>
            <option>美容造型</option>
          </select>
        </label>
        <label className="form-field">
          期望日期
          <input className="form-control" name="date" type="date" min={minDate} required />
        </label>
        <label className="form-field">
          期望时间
          <select className="form-control" name="time" required defaultValue="">
            <option value="">请选择</option>
            <option>上午 10:00 - 12:00</option>
            <option>下午 13:00 - 16:00</option>
            <option>傍晚 17:00 - 20:00</option>
          </select>
        </label>
        <label className="form-field md:col-span-2">
          宠物情况
          <textarea
            className="form-control min-h-[120px] resize-y py-3"
            name="note"
            rows={4}
            placeholder="体型、毛量、是否怕水、是否有皮肤敏感等"
          />
        </label>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button className="button-primary" type="submit">
          提交预约
        </button>
        <span className="min-h-6 text-sm font-extrabold text-mint-dark" role="status" aria-live="polite">
          {status}
        </span>
      </div>
    </form>
  );
}
