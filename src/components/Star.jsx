import { useEffect, useRef } from "react";
import styles from "./Star.module.css";

function Star({ id, position, destroyStar }) {
    const starRef = useRef(null);

    useEffect(() => {
        starRef.current?.focus();
    }, []);

    function handleClick() {
        destroyStar(id);
    }

    function handleKeyDown(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            destroyStar(id);
        }
    }

    return (
        <div
            ref={starRef}
            className={styles.star}
            tabIndex={0}
            role="button"
            aria-label="Destroy star"
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            style={{ left: position.x, top: position.y }}
        >
            &#9733;
        </div>
    );
}

export default Star;
