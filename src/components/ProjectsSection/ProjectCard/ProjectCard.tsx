import { AnimatePresence } from "framer-motion"
import { projectData } from "../../../types/projectData"
import styles from "./ProjectCard.module.scss"
import { useState, useEffect, MouseEvent } from "react"
import { preloadImages, onIdle } from "../../../utils/preloadImages"
import { motion } from "framer-motion"
import { LiaExternalLinkAltSolid } from "react-icons/lia";
import { IoMdCloseCircle } from "react-icons/io";
import ProjectCardCarousel from "./ProjectCardCarousel/ProjectCardCarousel"

// Smooth "ease out" for opening, quicker "ease in" for closing
const panelIn = { duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] } as const
const panelOut = { duration: 0.35, ease: [0.64, 0, 0.78, 0] } as const

interface ProjectCardProps {
    data: projectData
}

// const cardVariants = {
//     hover: {
//     },
//     initial: {
//     },
// }

// const headerVariants = {
//     hover: {
//         color: "#2657eb",
//         width: "120%"
//     },
//     initial: {
//         color: "white",
//         width: "50%"
//     }
// }

// const imageVariants = {
//     hover: {
//         scale: 1.25
//     },
//     initial: {
//         scale: 1
//     }
// }

export const ProjectCard = ({ data }: ProjectCardProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const [isHover, setIsHover] = useState(false)

    // Warm up the first slide in the background so the modal never opens blank
    useEffect(() => onIdle(() => preloadImages(data.images.slice(0, 1))), [data.images])

    // Fetch the rest as soon as the user shows intent to open this card
    const preload = () => preloadImages(data.images)

    const open = () => {
        preload()
        setIsOpen(true)
    }
    const close = (e?: MouseEvent) => {
        e?.stopPropagation()
        setIsOpen(false)
        setIsHover(false)
    }

    return (
        <motion.div
            onMouseEnter={() => {
                setIsHover(true)
                preload()
            }}
            onFocus={preload}
            onTouchStart={preload}
            onMouseLeave={() => setIsHover(false)}
            className={styles.container}
            onClick={open}>
            <motion.img style={(isOpen || isHover) ? { scale: 1.1, transition: "all 0.4s" } : { transition: "all 0.4s" }} transition={{ duration: 0.3 }} src={data.previewImage} alt={data.header} className={styles["preview-image"]} />
            <motion.h1 style={(isOpen || isHover) ? { color: "#2657eb", width: "110%", transition: "all 0.4s" } : { width: "75%", transition: "all 0.4s" }} transition={{ duration: 0.2 }} className={styles["preview-header"]}>{data.header}</motion.h1>
            <AnimatePresence>
                {
                    isOpen &&
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, pointerEvents: "auto", transition: { duration: 0.3, ease: "easeOut" } }}
                        exit={{ opacity: 0, pointerEvents: "none", transition: { duration: 0.3, delay: 0.15, ease: "easeIn" } }}
                        className={styles.modal}
                        onClick={close}>
                        <motion.div onClick={(e) => e.stopPropagation()} initial={{ x: "-120%", opacity: 0 }} animate={{ x: 0, opacity: 1, transition: panelIn }} exit={{ x: "-120%", opacity: 0, transition: panelOut }} className={styles["modal-slideshow"]}>
                            <div className={styles["carousel-wrapper"]}>
                                <ProjectCardCarousel slides={data.images} />
                            </div>
                        </motion.div>
                        <motion.div onClick={(e) => e.stopPropagation()} initial={{ x: "120%", opacity: 0 }} animate={{ x: 0, opacity: 1, transition: panelIn }} exit={{ x: "120%", opacity: 0, transition: panelOut }} className={styles["modal-description"]}>
                            <div className={styles["description-bar"]}>
                                <h1 className={styles["bar-header"]}>{data.header}</h1>
                                <div className={styles["bar-links"]}>
                                    <a href={data.link} target="_blank" rel="noreferrer">
                                        <motion.button whileHover={{ scale: 1.1, borderRadius: "50%" }} transition={{ duration: 0.5, type: "spring", stiffness: 400, damping: 11 }} className={styles["bar-button"]}>
                                            <LiaExternalLinkAltSolid />
                                        </motion.button>
                                    </a>
                                    <motion.button whileHover={{ scale: 1.1, borderRadius: "50%" }} transition={{ duration: 0.5, type: "spring", stiffness: 400, damping: 11 }} className={styles["bar-button"]} onClick={close}>
                                        <IoMdCloseCircle />
                                    </motion.button>
                                </div>
                            </div>
                            <div className={styles["description-info"]}>
                                {data.description}
                            </div>

                        </motion.div>

                    </motion.div>
                }
            </AnimatePresence>
        </motion.div>
    )
}
