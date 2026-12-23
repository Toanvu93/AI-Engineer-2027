import { useState } from "react";
import type { Step, StepCmd } from "../types";
import { RichText } from "./RichText";

function CmdBlock({ cmd }: { cmd: StepCmd }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cmd.code);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch {
      // Clipboard chỉ có trên trang https hoặc localhost; lỗi thì người dùng vẫn bôi đen để chép tay.
    }
  };
  return (
    <div className="cmd">
      <div className="cmd-bar">
        <span>{cmd.label ?? "Terminal"}</span>
        <button
          type="button"
          onClick={() => void copy()}
          aria-label={`Chép: ${cmd.label ?? "lệnh"}`}
        >
          {copied ? "Đã chép" : "Chép"}
        </button>
      </div>
      <pre tabIndex={0}>{cmd.code}</pre>
    </div>
  );
}

/** Danh sách bước đánh số. Bước dạng chuỗi hiện như văn bản, bước dạng object kèm lệnh, link và lưu ý. */
export function StepList({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="steps">
      {steps.map((s) => {
        const d = typeof s === "string" ? { text: s } : s;
        return (
          <li key={d.text}>
            <RichText text={d.text} />
            {d.cmds?.map((c) => (
              <CmdBlock key={`${c.label ?? ""}${c.code}`} cmd={c} />
            ))}
            {d.links?.length ? (
              <ul className="step-links">
                {d.links.map((l) => (
                  <li key={l.u}>
                    <a href={l.u} target="_blank" rel="noopener noreferrer">
                      {l.t}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            {d.note ? (
              <p className="step-note">
                <RichText text={d.note} />
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
