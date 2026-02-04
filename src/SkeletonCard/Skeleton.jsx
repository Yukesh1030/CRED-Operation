import React, { useEffect, useState } from "react";
import './Skeleton.css'

const Skeleton = ({ width = "100%", height = "20px" }) => {
    return (
        <div
            style={{
                width,
                height,
                background: "#e0e0e0",
                borderRadius: "8px",
                margin: "8px 0",
                animation: "pulse 1.5s infinite"
            }}
        ></div>
    );
};

export const SkeletonCard = () => {
    return (
        <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "12px" }}>
            <Skeleton width="60%" height="20px" />
            <Skeleton width="40%" height="20px" />
            <Skeleton width="80%" height="20px" />
        </div>
    );
};

export default Skeleton;