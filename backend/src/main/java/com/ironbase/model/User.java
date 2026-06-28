package com.ironbase.model;

import com.fasterxml.jackson.annotation.JsonTypeInfo;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Abstract class User.
 * Merupakan superclass untuk GymMember dan Staff.
 * Strategi inheritance: JOINED (setiap subclass punya tabel sendiri,
 * terhubung lewat foreign key ke tabel users).
 */
@Entity
@Table(name = "users")
@Inheritance(strategy = InheritanceType.JOINED)
@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, include = JsonTypeInfo.As.PROPERTY, property = "role")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public abstract class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    protected Long id;

    @NotBlank(message = "Nama wajib diisi")
    @Column(nullable = false)
    protected String nama;

    @NotBlank(message = "Nomor telepon wajib diisi")
    @Column(name = "no_telp", nullable = false)
    protected String noTelp;

    @Email(message = "Format email tidak valid")
    @NotBlank(message = "Email wajib diisi")
    @Column(nullable = false, unique = true)
    protected String email;

    @NotBlank(message = "Password wajib diisi")
    @Column(nullable = false)
    protected String password;

    /**
     * Method login sederhana: mencocokkan password.
     * Pada implementasi nyata, password harus di-hash (BCrypt) dan
     * proses ini idealnya ditangani oleh Spring Security.
     */
    public boolean login(String email, String password) {
        return this.email.equalsIgnoreCase(email) && this.password.equals(password);
    }

    public void logout() {
        // Pada implementasi nyata: invalidate session/token di sisi server.
    }

    /**
     * Method abstrak: setiap subclass WAJIB mendefinisikan role-nya sendiri.
     * Ini adalah salah satu poin penerapan Abstract Class.
     */
    public abstract String getRole();
}
