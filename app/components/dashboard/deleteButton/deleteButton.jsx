'use client';

function DeleteButton({ className, message }) {
  const handleClick = (e) => {
    if (!window.confirm(message)) {
      e.preventDefault();
    }
  };

  return (
    <button type="submit" className={className} onClick={handleClick}>
      Delete
    </button>
  );
}

export default DeleteButton;
