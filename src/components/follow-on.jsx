import { FaLinkedin, FaXTwitter, FaGithub } from "react-icons/fa6";

const FollowOn = () => {
  return (
    <div className="faded-text pt-2">
      <div className="flex gap-4 pt-3">
         <span>Follow on :</span>
        <a href="https://github.com/tufailsarovar">
          <FaGithub size={20} />
        </a>
        <a href="https://x.com/tufailsarovar">
          <FaXTwitter size={20} />
        </a>
        <a href="https://www.linkedin.com/in/tufailsarovar">
          <FaLinkedin size={20} />
        </a>
      </div>
    </div>
  );
};

export default FollowOn;
