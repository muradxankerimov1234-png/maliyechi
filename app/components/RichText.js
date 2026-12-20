function renderInline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : (
      part
    )
  );
}

export default function RichText({ text, className = "" }) {
  const blocks = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length === 0) return;
    const items = listItems;
    listItems = [];
    blocks.push(
      <ul className="rich-list" key={`list-${blocks.length}`}>
        {items.map((item, index) => (
          <li key={index}>{renderInline(item)}</li>
        ))}
      </ul>
    );
  };

  text.split("\n").forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushList();
      return;
    }

    if (line.startsWith("### ") || line.startsWith("## ")) {
      flushList();
      blocks.push(
        <h4 className="rich-subhead" key={`head-${index}`}>
          {renderInline(line.replace(/^#{2,3}\s*/, ""))}
        </h4>
      );
      return;
    }

    if (line.startsWith("- ")) {
      listItems.push(line.slice(2));
      return;
    }

    flushList();
    blocks.push(
      <p key={`p-${index}`}>{renderInline(line)}</p>
    );
  });

  flushList();

  return <div className={`rich-text ${className}`.trim()}>{blocks}</div>;
}
