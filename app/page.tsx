"use client";

import gsap from "gsap";
import SplitText from "gsap/SplitText";
import { useEffect } from "react";

const Page = () => {
  useEffect(() => {
    gsap.registerPlugin(SplitText);

    const profileImagesContainer = document.querySelector(".profile-images");
    const profileImages = document.querySelectorAll(".profile-images .img");
    const nameElements = document.querySelectorAll(".profile-names .name");
    const nameHeadings = document.querySelectorAll(".profile-names .name h1");

    nameHeadings.forEach((heading) => {
      const split = new SplitText(heading, { type: "chars" });
      split.chars.forEach((char) => {
        char.classList.add("letter");
      });
    });

    const defaultLetters = nameElements[0].querySelectorAll(".letter");
    gsap.set(defaultLetters, { y: "100%" });

    if (window.innerWidth >= 900) {
      profileImages.forEach((img, index) => {
        const correspondingName = nameElements[index + 1];
        const letters = correspondingName.querySelectorAll(".letter");

        img.addEventListener("mouseenter", () => {
          gsap.to(img, {
            width: 250,
            height: 250,
            duration: 0.5,
            ease: "power4.out",
          });

          gsap.to(letters, {
            y: "-100%",
            ease: "power4.out",
            duration: 0.75,
            stagger: {
              each: 0.025,
              from: "center",
            },
          });
        });

        img.addEventListener("mouseleave", () => {
          gsap.to(img, {
            width: 150,
            height: 150,
            duration: 0.5,
            ease: "power4.out",
          });

          gsap.to(letters, {
            y: "0%",
            ease: "power4.out",
            duration: 0.75,
            stagger: {
              each: 0.025,
              from: "center",
            },
          });
        });
      });

      profileImagesContainer?.addEventListener("mouseenter", () => {
        gsap.to(defaultLetters, {
          y: "0%",
          ease: "power4.out",
          duration: 0.75,
          stagger: {
            each: 0.025,
            from: "center",
          },
        });
      });

      profileImagesContainer?.addEventListener("mouseleave", () => {
        gsap.to(defaultLetters, {
          y: "100%",
          ease: "power4.out",
          duration: 0.75,
          stagger: {
            each: 0.025,
            from: "center",
          },
        });
      });
    }
  }, []);

  const celeb = [
    {
      img: "/image/img-1.jpg",
      name: "Keanu",
    },
    {
      img: "/image/img-2.jpg",
      name: "Johnny",
    },
    {
      img: "/image/img-3.jpg",
      name: "Brad",
    },
    {
      img: "/image/img-4.jpg",
      name: "Cillian",
    },
    {
      img: "/image/img-5.jpg",
      name: "Michael",
    },
    {
      img: "/image/img-6.jpg",
      name: "Leonardo",
    },
    {
      img: "/image/img-7.jpg",
      name: "Christian",
    },
    {
      img: "/image/img-8.jpg",
      name: "Charlie",
    },
    {
      img: "/image/img-9.jpg",
      name: "Henry",
    },
  ];

  return (
    <>
      <section className="team">
        <div className="flex items-center justify-center">
          <div className="profile-images">
          {celeb.map((item, index) => (
            <div className="img" key={index}>
              <img src={item.img} alt="" />
            </div>
          ))}
        </div>
        </div>
        
        <div className="profile-names">
          <div className="name default">
            <h1>Celebrities</h1>
          </div>
          {celeb.map((item, index) => (
            <div className="name" key={index}>
              <h1>{item.name}</h1>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
export default Page;
