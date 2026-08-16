export const Prompt = ({ cmd = "" }) => (
  <div className="flex">
    <span className="text-[#34d399]">sabinonweb</span>
    <span className="text-[#475569]">@</span>
    <span className="text-[#a78bfa]">portfolio</span>
    <span className="text-[#475569] whitespace-pre">:~$ {cmd}</span>
  </div>
);
