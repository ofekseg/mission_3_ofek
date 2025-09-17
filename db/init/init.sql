SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='TRADITIONAL,ALLOW_INVALID_DATES';

DROP SCHEMA IF EXISTS `meeting_management` ;
CREATE SCHEMA IF NOT EXISTS `meeting_management` DEFAULT CHARACTER SET latin1 ;
USE `meeting_management` ;


CREATE TABLE IF NOT EXISTS `meeting_management`.`development` (
  id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE INDEX id_UNIQUE (id ASC)
);

CREATE TABLE IF NOT EXISTS `meeting_management`.`meeting` (
  id_meeting INT PRIMARY KEY AUTO_INCREMENT,
  id_development_groups INT,
  descreption VARCHAR(255),
  room_meeeting VARCHAR(255),
  start_date_time VARCHAR(100),
  end_date_time VARCHAR(100),
  FOREIGN KEY (id_development_groups) REFERENCES Lecturers(id)
);


INSERT INTO `meeting_management`.`development` (`name`) VALUES ('Group_1');
INSERT INTO `meeting_management`.`development` (`name`) VALUES ('Group_2');
INSERT INTO `meeting_management`.`development` (`name`) VALUES ('Group_3');
INSERT INTO `meeting_management`.`development` (`name`) VALUES ('Group_4');
INSERT INTO `meeting_management`.`development` (`name`) VALUES ('Group_5');
INSERT INTO `meeting_management`.`development` (`name`) VALUES ('Group_6');